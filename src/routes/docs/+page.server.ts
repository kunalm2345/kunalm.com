import { fail } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { Actions } from './$types';

const CONTACT_EMAIL = 'kunalm@duck.com';

function normalizeUrl(raw: string): string | null {
	const trimmed = raw.trim();
	if (!trimmed) return null;
	const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
	try {
		const parsed = new URL(candidate);
		if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) {
			return null;
		}
		return parsed.toString();
	} catch {
		return null;
	}
}

function isValidEmail(raw: string): boolean {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

function buildMailto(docsUrl: string, email: string): string {
	const subject = `Docs audit request: ${docsUrl}`;
	const body = `Hi Kunal,\n\nI'd love a manual audit of our docs:\n\nDocs URL: ${docsUrl}\nReply-to email: ${email}\n`;
	return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const actions: Actions = {
	default: async ({ request, fetch }) => {
		const data = await request.formData();
		const rawDocsUrl = String(data.get('docsUrl') ?? '');
		const rawEmail = String(data.get('email') ?? '').trim();

		const docsUrl = normalizeUrl(rawDocsUrl);
		if (!docsUrl) {
			return fail(400, {
				error: 'Please enter a valid docs URL (e.g. https://docs.example.com).',
				docsUrl: rawDocsUrl,
				email: rawEmail
			});
		}

		if (!isValidEmail(rawEmail)) {
			return fail(400, {
				error: 'Please enter a valid email address.',
				docsUrl: rawDocsUrl,
				email: rawEmail
			});
		}

		const mailtoUrl = buildMailto(docsUrl, rawEmail);
		const webhookUrl = env.AUDIT_WEBHOOK_URL?.trim();

		if (webhookUrl) {
			try {
				const res = await fetch(webhookUrl, {
					method: 'POST',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({
						docsUrl,
						email: rawEmail,
						source: 'kunalm.com/docs',
						submittedAt: new Date().toISOString()
					})
				});
				if (res.ok) {
					return { submitted: true, delivered: true, docsUrl, email: rawEmail, mailtoUrl };
				}
			} catch {
				// Fall through to mailto fallback below
			}
		}

		return { submitted: true, delivered: false, docsUrl, email: rawEmail, mailtoUrl };
	}
};
