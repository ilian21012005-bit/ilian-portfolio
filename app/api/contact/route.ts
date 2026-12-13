import { NextResponse } from "next/server";
import { CONTACT } from "@/lib/contact";
import {
	MAX_BODY_BYTES,
	REQUEST_LIMIT,
	REQUEST_WINDOW_MS,
	SUBMISSION_LIMIT,
	SUBMISSION_WINDOW_MS,
	SlidingWindowLimiter,
	getClientIp,
	isAllowedOrigin,
	isUpstreamSuccess,
	parseContentLength,
	readJsonBodyWithLimit,
	validateContactPayload,
} from "@/lib/contact-guard";
import { SITE_URL } from "@/lib/site";

const requestLimiter = new SlidingWindowLimiter(
	REQUEST_LIMIT,
	REQUEST_WINDOW_MS,
);
const submissionLimiter = new SlidingWindowLimiter(
	SUBMISSION_LIMIT,
	SUBMISSION_WINDOW_MS,
);

const ALLOWED_ORIGINS = new Set<string>();
try {
	ALLOWED_ORIGINS.add(new URL(SITE_URL).origin);
} catch {
	// Ignore invalid SITE_URL configuration
}

const failure = (status: number) =>
	NextResponse.json({ ok: false }, { status });

const rateLimited = (retryAfter: number) =>
	NextResponse.json(
		{ ok: false },
		{ status: 429, headers: { "Retry-After": String(retryAfter) } },
	);

export async function POST(request: Request) {
	const clientIp = getClientIp(request);
	const reqLimit = requestLimiter.check(clientIp);
	if (!reqLimit.allowed) return rateLimited(reqLimit.retryAfter);

	if (!isAllowedOrigin(request, ALLOWED_ORIGINS)) return failure(403);

	const contentType = request.headers
		.get("content-type")
		?.split(";")[0]
		?.trim()
		.toLowerCase();
	if (contentType !== "application/json") return failure(400);

	const contentLength = parseContentLength(
		request.headers.get("content-length"),
		MAX_BODY_BYTES,
	);
	if (!contentLength.ok) return failure(contentLength.status);

	const parsed = await readJsonBodyWithLimit(request, MAX_BODY_BYTES);
	if (!parsed.ok) return failure(parsed.status);

	const validation = validateContactPayload(parsed.data);
	if (validation.kind === "honeypot") {
		return NextResponse.json({ ok: true });
	}
	if (validation.kind === "invalid") {
		return failure(400);
	}

	const subLimit = submissionLimiter.check(clientIp);
	if (!subLimit.allowed) return rateLimited(subLimit.retryAfter);

	const formspree = process.env.FORMSPREE_ID?.trim();
	const endpoint = formspree
		? `https://formspree.io/f/${encodeURIComponent(formspree)}`
		: `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT.email)}`;

	try {
		const res = await fetch(endpoint, {
			method: "POST",
			headers: {
				Accept: "application/json",
				"Content-Type": "application/json",
			},
			body: JSON.stringify({
				name: validation.name,
				email: validation.email,
				message: validation.message,
				_replyto: validation.email,
				_subject: `Portfolio — ${validation.name}`,
			}),
			signal: AbortSignal.timeout(10000),
		});
		if (!res.ok) return failure(502);
		const result: unknown = await res.json();
		if (!isUpstreamSuccess(result)) {
			return failure(502);
		}
		return NextResponse.json({ ok: true });
	} catch {
		return failure(502);
	}
}
