import assert from "node:assert/strict";
import { describe, it } from "node:test";
import fc from "fast-check";
import {
	SlidingWindowLimiter,
	getClientIp,
	hasControlChars,
	hasUnsafeMessageControlChars,
	isAllowedOrigin,
	isUpstreamSuccess,
	isValidEmail,
	parseContentLength,
	readJsonBodyWithLimit,
	validateContactPayload,
} from "@/lib/contact-guard";

const SAFE_CHAR = fc.constantFrom(
	..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ._-!'?",
);
const safeNonEmptyString = (maxLength: number) =>
	fc
		.array(SAFE_CHAR, { minLength: 1, maxLength })
		.map((chars) => chars.join("").trim())
		.filter((value) => value.length >= 1);

const LOCAL_CHAR = fc.constantFrom(
	..."abcdefghijklmnopqrstuvwxyz0123456789_-+",
);
const DOMAIN_CHAR = fc.constantFrom(..."abcdefghijklmnopqrstuvwxyz0123456789");
const VALID_EMAIL_ARB = fc
	.tuple(
		fc.array(LOCAL_CHAR, { minLength: 1, maxLength: 16 }).map((c) => c.join("")),
		fc.array(DOMAIN_CHAR, { minLength: 1, maxLength: 12 }).map((c) => c.join("")),
		fc.constantFrom("fr", "com", "org", "net", "dev", "io"),
	)
	.map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

describe("contact-guard property tests", () => {
	it("SlidingWindowLimiter matches exact sliding-window oracle when maxKeys >= distinct keys", () => {
		fc.assert(
			fc.property(
				fc.integer({ min: 1, max: 12 }),
				fc.integer({ min: 1000, max: 60_000 }),
				fc.array(
					fc.record({
						key: fc.constantFrom("ip-a", "ip-b", "ip-c", "ip-d", "ip-e", "ip-f"),
						delta: fc.integer({ min: -500, max: 20_000 }),
					}),
					{ minLength: 1, maxLength: 80 },
				),
				(limit, windowMs, ops) => {
					const maxKeys = 10;
					const limiter = new SlidingWindowLimiter(limit, windowMs, maxKeys);
					const oracle = new Map<string, number[]>();
					let now = 1_000_000;

					for (const op of ops) {
						now += op.delta;
						const res = limiter.check(op.key, now);
						assert.ok(limiter.size <= maxKeys);

						const cutoff = now - windowMs;
						const active = (oracle.get(op.key) ?? []).filter((ts) => ts > cutoff);
						if (res.allowed) {
							assert.equal(res.retryAfter, 0);
							assert.ok(active.length < limit);
							active.push(now);
							oracle.set(op.key, active);
						} else {
							assert.ok(Number.isInteger(res.retryAfter) && res.retryAfter >= 1);
							assert.ok(active.length >= limit);
						}
					}
				},
			),
			{ numRuns: 150 },
		);
	});

	it("SlidingWindowLimiter always bounds tracked keys <= maxKeys even under extreme churn", () => {
		fc.assert(
			fc.property(
				fc.integer({ min: 1, max: 5 }),
				fc.integer({ min: 1, max: 10 }),
				fc.array(
					fc.record({
						key: fc.string({ minLength: 1, maxLength: 8 }),
						delta: fc.integer({ min: 0, max: 5_000 }),
					}),
					{ minLength: 1, maxLength: 60 },
				),
				(limit, maxKeys, ops) => {
					const limiter = new SlidingWindowLimiter(limit, 10_000, maxKeys);
					let now = 1_000_000;
					for (const op of ops) {
						now += op.delta;
						const res = limiter.check(op.key, now);
						assert.ok(limiter.size <= maxKeys);
						if (!res.allowed) {
							assert.ok(Number.isInteger(res.retryAfter) && res.retryAfter >= 1);
						}
					}
				},
			),
			{ numRuns: 100 },
		);
	});

	it("SlidingWindowLimiter resists spoofed-key flood eviction for saturated keys", () => {
		fc.assert(
			fc.property(
				fc.integer({ min: 2, max: 10 }),
				fc.integer({ min: 2, max: 25 }),
				(limit, maxKeys) => {
					const windowMs = 60_000;
					const limiter = new SlidingWindowLimiter(limit, windowMs, maxKeys);
					const targetIp = "203.0.113.42";
					const t0 = 10_000_000;

					for (let i = 0; i < limit; i++) {
						assert.equal(limiter.check(targetIp, t0 + i).allowed, true);
					}
					assert.equal(limiter.check(targetIp, t0 + limit).allowed, false);

					// Flood more distinct single-hit keys than maxKeys.
					for (let i = 0; i < maxKeys * 3; i++) {
						limiter.check(`198.51.100.${i}`, t0 + limit + 10 + i);
						assert.ok(limiter.size <= maxKeys);
					}

					// Target IP remains blocked inside the active window.
					const recheck = limiter.check(targetIp, t0 + limit + maxKeys * 4);
					assert.equal(recheck.allowed, false);
					assert.ok(recheck.retryAfter >= 1);

					// Advancing past windowMs restores allowance.
					const recovered = limiter.check(targetIp, t0 + limit + windowMs + 1);
					assert.equal(recovered.allowed, true);
				},
			),
			{ numRuns: 100 },
		);
	});

	it("parseContentLength enforces 400 vs 413 vs ok accurately", () => {
		fc.assert(
			fc.property(
				fc.integer({ min: 1, max: 50_000 }),
				fc.integer({ min: 0, max: 100_000 }),
				(maxBytes, declared) => {
					const res = parseContentLength(`  ${declared}  `, maxBytes);
					if (declared <= maxBytes) {
						assert.deepEqual(res, { ok: true });
					} else {
						assert.deepEqual(res, { ok: false, status: 413 });
					}
				},
			),
		);

		fc.assert(
			fc.property(
				fc.string().filter((s) => !/^\s*\d+\s*$/.test(s)),
				(badHeader) => {
					assert.deepEqual(parseContentLength(badHeader, 20_000), {
						ok: false,
						status: 400,
					});
				},
			),
		);
	});

	it("readJsonBodyWithLimit handles arbitrary chunk boundaries and enforces maxBytes", async () => {
		await fc.assert(
			fc.asyncProperty(
				fc.dictionary(
					safeNonEmptyString(12),
					fc.oneof(fc.string({ maxLength: 30 }), fc.integer(), fc.boolean()),
					{ minKeys: 0, maxKeys: 6, noNullPrototype: true },
				),
				fc.integer({ min: 1, max: 16 }),
				async (payload, chunkSize) => {
					const raw = new TextEncoder().encode(JSON.stringify(payload));
					const stream = new ReadableStream<Uint8Array>({
						start(controller) {
							for (let i = 0; i < raw.byteLength; i += chunkSize) {
								controller.enqueue(raw.subarray(i, i + chunkSize));
							}
							controller.close();
						},
					});
					const req = new Request("https://example.test/api/contact", {
						method: "POST",
						body: stream,
						duplex: "half",
					} as RequestInit);

					const okRes = await readJsonBodyWithLimit(req, raw.byteLength);
					assert.equal(okRes.ok, true);
					if (okRes.ok) {
						assert.deepEqual(okRes.data, payload);
					}

					if (raw.byteLength > 0) {
						const overStream = new ReadableStream<Uint8Array>({
							start(controller) {
								for (let i = 0; i < raw.byteLength; i += chunkSize) {
									controller.enqueue(raw.subarray(i, i + chunkSize));
								}
								controller.close();
							},
						});
						const overReq = new Request("https://example.test/api/contact", {
							method: "POST",
							body: overStream,
							duplex: "half",
						} as RequestInit);
						const overRes = await readJsonBodyWithLimit(
							overReq,
							raw.byteLength - 1,
						);
						assert.deepEqual(overRes, { ok: false, status: 413 });
					}
				},
			),
			{ numRuns: 80 },
		);
	});

	it("readJsonBodyWithLimit rejects JSON non-objects with 400", async () => {
		await fc.assert(
			fc.asyncProperty(
				fc.oneof(fc.constant(null), fc.array(fc.jsonValue()), fc.integer(), fc.string(), fc.boolean()),
				async (nonObject) => {
					const req = new Request("https://example.test/api/contact", {
						method: "POST",
						body: JSON.stringify(nonObject),
					});
					const res = await readJsonBodyWithLimit(req, 20_000);
					assert.deepEqual(res, { ok: false, status: 400 });
				},
			),
		);
	});

	it("getClientIp gates x-vercel-forwarded-for on VERCEL=1, prefers rightmost XFF, and caps at 64", () => {
		fc.assert(
			fc.property(
				fc.option(safeNonEmptyString(80), { nil: undefined }),
				fc.option(safeNonEmptyString(80), { nil: undefined }),
				fc.option(safeNonEmptyString(80), { nil: undefined }),
				fc.boolean(),
				(vercel, realIp, forwarded, onVercel) => {
					const headers = new Headers();
					if (vercel) headers.set("x-vercel-forwarded-for", `${vercel}, 10.0.0.1`);
					if (realIp) headers.set("x-real-ip", realIp);
					if (forwarded) headers.set("x-forwarded-for", `198.51.100.9, ${forwarded}`);
					const req = new Request("https://example.test/api/contact", { headers });
					const ip = getClientIp(req, onVercel);
					assert.ok(ip.length >= 1 && ip.length <= 64);
					if (onVercel && vercel) {
						assert.equal(ip, vercel.slice(0, 64));
					} else if (realIp) {
						assert.equal(ip, realIp.slice(0, 64));
					} else if (forwarded) {
						assert.equal(ip, forwarded.slice(0, 64));
					} else {
						assert.equal(ip, "unknown");
					}
				},
			),
		);

		const spoofed = new Request("https://example.test/api/contact", {
			headers: {
				"x-vercel-forwarded-for": "203.0.113.99",
				"x-forwarded-for": "1.2.3.4, 198.51.100.77",
			},
		});
		assert.equal(getClientIp(spoofed, false), "198.51.100.77");
		assert.equal(getClientIp(spoofed, true), "203.0.113.99");
	});

	it("isAllowedOrigin accepts missing or allowlisted origins and rejects others", () => {
		const allowed = new Set(["https://ilian-portfolio-kohl.vercel.app"]);
		fc.assert(
			fc.property(
				fc.webUrl().filter((u) => {
					const origin = new URL(u).origin;
					return (
						origin !== "https://ilian-portfolio-kohl.vercel.app" &&
						origin !== "https://example.test"
					);
				}),
				(foreignOrigin) => {
					const noOrigin = new Request("https://example.test/api/contact");
					assert.equal(isAllowedOrigin(noOrigin, allowed), true);

					const sameOrigin = new Request("https://example.test/api/contact", {
						headers: { origin: "https://example.test" },
					});
					assert.equal(isAllowedOrigin(sameOrigin, allowed), true);

					const allowlisted = new Request("https://example.test/api/contact", {
						headers: { origin: "https://ilian-portfolio-kohl.vercel.app" },
					});
					assert.equal(isAllowedOrigin(allowlisted, allowed), true);

					const foreign = new Request("https://example.test/api/contact", {
						headers: { origin: new URL(foreignOrigin).origin },
					});
					assert.equal(isAllowedOrigin(foreign, allowed), false);
				},
			),
		);
	});

	it("email and control-char validators block injection vectors and accept clean inputs", () => {
		const unsafeChar = fc.constantFrom(
			"\u0000",
			"\u0007",
			"\u001b",
			"\u007f",
			"\u2028",
			"\u2029",
		);

		fc.assert(
			fc.property(
				safeNonEmptyString(40),
				VALID_EMAIL_ARB,
				safeNonEmptyString(200),
				(name, email, message) => {
					assert.equal(isValidEmail(email), true);
					const res = validateContactPayload({ name, email, message });
					assert.equal(res.kind, "valid");
				},
			),
		);

		fc.assert(
			fc.property(
				safeNonEmptyString(20),
				VALID_EMAIL_ARB,
				safeNonEmptyString(40),
				unsafeChar,
				(name, email, message, badChar) => {
					assert.equal(hasControlChars(badChar), true);
					assert.equal(hasUnsafeMessageControlChars(badChar), true);
					assert.equal(
						validateContactPayload({
							name: `${name}${badChar}x`,
							email,
							message,
						}).kind,
						"invalid",
					);
					assert.equal(
						validateContactPayload({
							name,
							email: `a${badChar}${email}`,
							message,
						}).kind,
						"invalid",
					);
					assert.equal(
						validateContactPayload({
							name,
							email,
							message: `${message}${badChar}x`,
						}).kind,
						"invalid",
					);
				},
			),
		);

		// Multiline messages with \n, \r\n, \t remain valid.
		fc.assert(
			fc.property(
				safeNonEmptyString(20),
				VALID_EMAIL_ARB,
				safeNonEmptyString(30),
				safeNonEmptyString(30),
				(name, email, line1, line2) => {
					const res = validateContactPayload({
						name,
						email,
						message: `${line1}\r\n\t${line2}`,
					});
					assert.equal(res.kind, "valid");
				},
			),
		);

		// Honeypot takes precedence over invalid fields.
		fc.assert(
			fc.property(safeNonEmptyString(20), (botField) => {
				const res = validateContactPayload({ website: botField });
				assert.deepEqual(res, { kind: "honeypot" });
			}),
		);
	});

	it("isUpstreamSuccess safely handles arbitrary JSON values and rejects ok:false or error", () => {
		fc.assert(
			fc.property(fc.jsonValue(), (val) => {
				const ok = isUpstreamSuccess(val);
				if (val === null || typeof val !== "object" || Array.isArray(val)) {
					assert.equal(ok, false);
				} else {
					const rec = val as Record<string, unknown>;
					const expected =
						rec.success !== false &&
						rec.success !== "false" &&
						rec.ok !== false &&
						rec.ok !== "false" &&
						!rec.errors &&
						!rec.error;
					assert.equal(ok, expected);
				}
			}),
		);

		assert.equal(isUpstreamSuccess({ ok: false }), false);
		assert.equal(isUpstreamSuccess({ ok: "false" }), false);
		assert.equal(isUpstreamSuccess({ error: "Invalid form" }), false);
		assert.equal(isUpstreamSuccess({ errors: [{ message: "Bad" }] }), false);
		assert.equal(isUpstreamSuccess({ success: false }), false);
		assert.equal(isUpstreamSuccess({ ok: true }), true);
		assert.equal(isUpstreamSuccess({ success: "true" }), true);
	});
});
