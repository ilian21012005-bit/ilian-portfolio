export const MAX_BODY_BYTES = 20000;
export const REQUEST_LIMIT = 30;
export const REQUEST_WINDOW_MS = 60_000;
export const SUBMISSION_LIMIT = 5;
export const SUBMISSION_WINDOW_MS = 15 * 60_000;
export const MAX_TRACKED_IPS = 1000;

/**
 * In-memory sliding-window rate limiter.
 * State is scoped per Node process / warm serverless instance (0 EUR setup without Redis/KV).
 */
export class SlidingWindowLimiter {
	private readonly limit: number;
	private readonly windowMs: number;
	private readonly maxTrackedKeys: number;
	private readonly hits = new Map<string, number[]>();

	constructor(
		limit: number,
		windowMs: number,
		maxTrackedKeys = MAX_TRACKED_IPS,
	) {
		this.limit = limit;
		this.windowMs = windowMs;
		this.maxTrackedKeys = maxTrackedKeys;
	}

	get size(): number {
		return this.hits.size;
	}

	check(
		key: string,
		now = Date.now(),
	): { allowed: boolean; retryAfter: number } {
		if (this.limit <= 0) {
			return {
				allowed: false,
				retryAfter: Math.max(1, Math.ceil(this.windowMs / 1000)),
			};
		}

		const cutoff = now - this.windowMs;
		const active = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);

		if (active.length >= this.limit) {
			// Refresh MRU order so saturated keys are not evicted before idle ones.
			this.hits.delete(key);
			this.hits.set(key, active);
			const oldest = Math.min(...active);
			const retryAfter = Math.max(
				1,
				Math.ceil((oldest + this.windowMs - now) / 1000),
			);
			this.prune(cutoff);
			return { allowed: false, retryAfter };
		}

		active.push(now);
		this.hits.delete(key);
		this.hits.set(key, active);
		this.prune(cutoff);
		return { allowed: true, retryAfter: 0 };
	}

	private prune(cutoff: number): void {
		if (this.hits.size <= this.maxTrackedKeys) return;

		for (const [key, timestamps] of this.hits) {
			const active = timestamps.filter((ts) => ts > cutoff);
			if (active.length === 0) {
				this.hits.delete(key);
			} else {
				this.hits.set(key, active);
			}
		}

		if (this.hits.size <= this.maxTrackedKeys) return;

		// Evict oldest non-saturated keys first so key-flooding cannot clear blocked keys.
		for (const [key, timestamps] of this.hits) {
			if (this.hits.size <= this.maxTrackedKeys) break;
			if (timestamps.length < this.limit) {
				this.hits.delete(key);
			}
		}

		while (this.hits.size > this.maxTrackedKeys) {
			const oldestKey = this.hits.keys().next().value;
			if (oldestKey === undefined) break;
			this.hits.delete(oldestKey);
		}
	}
}

export function getClientIp(
	request: Request,
	trustVercelHeader = process.env.VERCEL === "1",
): string {
	if (trustVercelHeader) {
		const vercelForwarded = request.headers.get("x-vercel-forwarded-for");
		if (vercelForwarded) {
			const first = vercelForwarded.split(",")[0]?.trim();
			if (first) return first.slice(0, 64);
		}
	}
	const realIp = request.headers.get("x-real-ip")?.trim();
	if (realIp) return realIp.slice(0, 64);
	const forwardedFor = request.headers.get("x-forwarded-for");
	if (forwardedFor) {
		const parts = forwardedFor
			.split(",")
			.map((part) => part.trim())
			.filter(Boolean);
		const rightmost = parts[parts.length - 1];
		if (rightmost) return rightmost.slice(0, 64);
	}
	return "unknown";
}

export function isAllowedOrigin(
	request: Request,
	allowedOrigins: ReadonlySet<string>,
): boolean {
	const origin = request.headers.get("origin");
	if (!origin) return true;
	try {
		const originUrl = new URL(origin).origin;
		const requestOrigin = new URL(request.url).origin;
		return originUrl === requestOrigin || allowedOrigins.has(originUrl);
	} catch {
		return false;
	}
}

export function hasControlChars(value: string): boolean {
	for (let i = 0; i < value.length; i++) {
		const code = value.charCodeAt(i);
		if (code <= 0x1f || code === 0x7f || code === 0x2028 || code === 0x2029) {
			return true;
		}
	}
	return false;
}

export function hasUnsafeMessageControlChars(value: string): boolean {
	for (let i = 0; i < value.length; i++) {
		const code = value.charCodeAt(i);
		if (code === 0x09 || code === 0x0a || code === 0x0d) {
			continue;
		}
		if (code <= 0x1f || code === 0x7f || code === 0x2028 || code === 0x2029) {
			return true;
		}
	}
	return false;
}

export function isValidEmail(email: string): boolean {
	if (
		!email ||
		email.length > 254 ||
		hasControlChars(email) ||
		/[,;<>\\"\s]/.test(email)
	) {
		return false;
	}

	const atIndex = email.indexOf("@");
	if (atIndex <= 0 || email.indexOf("@", atIndex + 1) !== -1) {
		return false;
	}

	const local = email.slice(0, atIndex);
	const domain = email.slice(atIndex + 1);

	if (
		local.length > 64 ||
		local.startsWith(".") ||
		local.endsWith(".") ||
		local.includes("..") ||
		!/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)
	) {
		return false;
	}

	if (!domain || domain.length > 253 || !domain.includes(".")) {
		return false;
	}

	const labels = domain.split(".");
	for (const label of labels) {
		if (!/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/.test(label)) {
			return false;
		}
	}

	const tld = labels[labels.length - 1] ?? "";
	return /^[a-zA-Z]{2,}$/.test(tld);
}

export function parseContentLength(
	header: string | null,
	maxBytes = MAX_BODY_BYTES,
): { ok: true } | { ok: false; status: 400 | 413 } {
	if (header === null) return { ok: true };
	const trimmed = header.trim();
	if (!/^\d+$/.test(trimmed)) return { ok: false, status: 400 };
	const declaredLength = Number(trimmed);
	if (!Number.isSafeInteger(declaredLength) || declaredLength < 0) {
		return { ok: false, status: 400 };
	}
	if (declaredLength > maxBytes) return { ok: false, status: 413 };
	return { ok: true };
}

export async function readJsonBodyWithLimit(
	request: Request,
	maxBytes = MAX_BODY_BYTES,
): Promise<
	{ ok: true; data: Record<string, unknown> } | { ok: false; status: 400 | 413 }
> {
	const reader = request.body?.getReader();
	if (!reader) return { ok: false, status: 400 };

	const chunks: Uint8Array[] = [];
	let totalBytes = 0;

	try {
		while (true) {
			const { done, value } = await reader.read();
			if (done) break;
			if (!value) continue;
			totalBytes += value.byteLength;
			if (totalBytes > maxBytes) {
				await reader.cancel().catch(() => undefined);
				return { ok: false, status: 413 };
			}
			chunks.push(value);
		}
	} catch {
		return { ok: false, status: 400 };
	}

	const bytes = new Uint8Array(totalBytes);
	let offset = 0;
	for (const chunk of chunks) {
		bytes.set(chunk, offset);
		offset += chunk.byteLength;
	}

	try {
		const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
		const parsed: unknown = JSON.parse(text);
		if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
			return { ok: false, status: 400 };
		}
		return { ok: true, data: parsed as Record<string, unknown> };
	} catch {
		return { ok: false, status: 400 };
	}
}

export type ContactValidationResult =
	| { kind: "honeypot" }
	| { kind: "invalid" }
	| { kind: "valid"; name: string; email: string; message: string };

export function validateContactPayload(
	body: Record<string, unknown>,
): ContactValidationResult {
	if (typeof body.website === "string" && body.website.trim()) {
		return { kind: "honeypot" };
	}

	if (
		typeof body.name !== "string" ||
		typeof body.email !== "string" ||
		typeof body.message !== "string"
	) {
		return { kind: "invalid" };
	}

	const name = body.name.trim();
	const email = body.email.trim();
	const message = body.message.trim();

	if (
		!name ||
		name.length > 120 ||
		hasControlChars(name) ||
		!isValidEmail(email) ||
		!message ||
		message.length > 5000 ||
		hasUnsafeMessageControlChars(message)
	) {
		return { kind: "invalid" };
	}

	return { kind: "valid", name, email, message };
}

export function isUpstreamSuccess(payload: unknown): boolean {
	if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
		return false;
	}
	const record = payload as Record<string, unknown>;
	if (
		record.success === false ||
		record.success === "false" ||
		record.ok === false ||
		record.ok === "false" ||
		Boolean(record.errors) ||
		Boolean(record.error)
	) {
		return false;
	}
	return true;
}
