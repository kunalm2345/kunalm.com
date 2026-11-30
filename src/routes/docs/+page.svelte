<script lang="ts">
	import { enhance } from '$app/forms';
	import me from '$lib/assets/me.jpeg';
	import Wave from '$lib/components/Wave.svelte';
	import { tagColors, type Tag } from '$lib/tags';
	import type { ActionData } from './$types';

	interface Props {
		form: ActionData;
	}

	let { form }: Props = $props();

	const barColors = (['Research', 'Engineering', 'Content', 'Design', 'Marketing'] as Tag[]).map(
		(tag) => tagColors[tag]
	);

	interface DocExample {
		name: string;
		label: string;
		href: string;
		image: string;
		alt: string;
	}

	const docsExamples: DocExample[] = [
		{
			name: 'Context.dev',
			label: 'docs.context.dev',
			href: 'https://docs.context.dev',
			image: '/docs/context.webp',
			alt: 'Screenshot of Context.dev documentation'
		},
		{
			name: 'AgentMail',
			label: 'docs.agentmail.to',
			href: 'https://docs.agentmail.to',
			image: '/docs/agentmail.webp',
			alt: 'Screenshot of AgentMail documentation'
		},
		{
			name: 'Skyvern',
			label: 'skyvern.com/docs',
			href: 'https://www.skyvern.com/docs',
			image: '/docs/skyvern.webp',
			alt: 'Screenshot of Skyvern documentation'
		},
		{
			name: 'xpander.ai',
			label: 'docs.xpander.ai',
			href: 'https://docs.xpander.ai',
			image: '/docs/xpander.webp',
			alt: 'Screenshot of xpander.ai documentation'
		},
		{
			name: 'Limrun',
			label: 'docs.limrun.com',
			href: 'https://docs.limrun.com',
			image: '/docs/limrun.webp',
			alt: 'Screenshot of Limrun documentation'
		}
	];

	let submitting = $state(false);
</script>

<svelte:head>
	<title>Docs · Kunal Mishra</title>
	<meta
		name="description"
		content="Developer documentation for devtool, infra, and AI startups — built by Kunal Mishra."
	/>
</svelte:head>

<section class="hero-card" aria-labelledby="docs-title">
	<span class="polaroid rotate-6">
		<span class="postcard"><img src={me} alt="me, kunal" /></span>
	</span>

	<div class="hero-surface">
		<div class="color-bar" aria-hidden="true">
			{#each barColors as color}<span style:background={color}></span>{/each}
		</div>

		<div class="hero-body">
			<div class="hero-name mb-6">
				<a
					href="/"
					class="home-link squiggle-link font-mono text-sm font-semibold uppercase tracking-wider"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 16 16"
						fill="currentColor"
						width="12"
						height="12"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M14 8a.75.75 0 0 1-.75.75H4.56l3.22 3.22a.75.75 0 1 1-1.06 1.06l-4.5-4.5a.75.75 0 0 1 0-1.06l4.5-4.5a.75.75 0 0 1 1.06 1.06L4.56 7.25h8.69A.75.75 0 0 1 14 8Z"
							clip-rule="evenodd"
						/>
					</svg>
					Kunal Mishra
				</a>
				<h1 id="docs-title" class="font-serif text-4xl sm:text-5xl md:text-6xl">Docs</h1>
			</div>
			<div class="text-2xl">
				I write and design developer documentation for devtool, infra, and AI startups.
			</div>
		</div>

		<div class="tear">
			<Wave />
		</div>
	</div>

	<div class="stack-layer stack-layer-front">
		<div class="hero-footer">
			<div class="hero-actions">
				<a href="/cal" data-sveltekit-reload target="_blank" rel="noopener noreferrer" class="btn-primary">
					Book a call
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 16 16"
						fill="currentColor"
						class="size-3.5"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
							clip-rule="evenodd"
						/>
					</svg>
				</a>
				<a href="#audit" class="btn-secondary">Free manual audit</a>
				<a href="mailto:kunalm@duck.com" class="contact-link squiggle-link">
					Contact me
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 16 16"
						fill="currentColor"
						class="size-3.5"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
							clip-rule="evenodd"
						/>
					</svg>
				</a>
			</div>
		</div>
	</div>
	<div class="stack-layer stack-layer-back" aria-hidden="true"></div>
</section>

<section class="max-w-screen-xl mx-auto pb-16" aria-labelledby="work-title">
	<h2 id="work-title" class="kicker">Docs I've built</h2>

	<div class="docs-grid">
		{#each docsExamples as item}
			<a
				href={item.href}
				target="_blank"
				rel="noopener noreferrer"
				class="doc-card group"
			>
				<div class="doc-shot">
					<img src={item.image} alt={item.alt} width="1440" height="900" loading="lazy" />
				</div>
				<div class="doc-meta">
					<span class="doc-name font-serif">{item.name}</span>
					<span class="doc-url">
						{item.label}
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 16 16"
							fill="currentColor"
							class="size-3"
							aria-hidden="true"
						>
							<path
								fill-rule="evenodd"
								d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
								clip-rule="evenodd"
							/>
						</svg>
					</span>
				</div>
			</a>
		{/each}
	</div>
</section>

<section id="audit" class="audit-section" aria-labelledby="audit-title">
	<div class="audit-card">
		<div class="color-bar" aria-hidden="true">
			{#each barColors as color}<span style:background={color}></span>{/each}
		</div>

		<div class="audit-body">
			<div class="kicker kicker-left">Free manual audit</div>
			<h2 id="audit-title" class="audit-heading font-serif">Send me your docs</h2>
			<div class="audit-copy">
				Drop your docs link and email — I'll review them myself and send you a manual audit.
			</div>

			{#if form?.submitted}
				<div class="audit-success" role="status">
					{#if form.delivered}
						<div class="audit-status-title">Got it.</div>
						<div class="audit-status-text">
							I'll review <strong>{form.docsUrl}</strong> and send your manual audit to
							<strong>{form.email}</strong>.
						</div>
					{:else}
						<div class="audit-status-title">Ready to send.</div>
						<div class="audit-status-text">
							Click below to send your audit request for <strong>{form.docsUrl}</strong> to
							<strong>kunalm@duck.com</strong>, or book a quick call instead.
						</div>
						<div class="audit-status-actions">
							<a href={form.mailtoUrl} class="btn-primary">
								Open email to send
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 16 16"
									fill="currentColor"
									class="size-3.5"
									aria-hidden="true"
								>
									<path
										fill-rule="evenodd"
										d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
										clip-rule="evenodd"
									/>
								</svg>
							</a>
						</div>
					{/if}
				</div>
			{:else}
				<form
					method="POST"
					class="audit-form"
					use:enhance={() => {
						submitting = true;
						return async ({ result, update }) => {
							submitting = false;
							await update();
							if (
								result.type === 'success' &&
								result.data &&
								result.data.submitted &&
								!result.data.delivered &&
								typeof result.data.mailtoUrl === 'string'
							) {
								window.location.href = result.data.mailtoUrl;
							}
						};
					}}
				>
					<div class="form-grid">
						<label class="field">
							<span class="field-label">Docs URL</span>
							<input
								type="text"
								inputmode="url"
								name="docsUrl"
								required
								placeholder="https://docs.yourcompany.com"
								value={form?.docsUrl ?? ''}
								class="field-input"
							/>
						</label>

						<label class="field">
							<span class="field-label">Your email</span>
							<input
								type="email"
								name="email"
								required
								placeholder="you@company.com"
								value={form?.email ?? ''}
								class="field-input"
							/>
						</label>
					</div>

					{#if form?.error}
						<div class="audit-error" role="alert">{form.error}</div>
					{/if}

					<div class="form-actions">
						<button type="submit" disabled={submitting} class="btn-primary">
							{submitting ? 'Sending...' : 'Request manual audit'}
						</button>
					</div>
				</form>
			{/if}

			<div class="audit-divider" aria-hidden="true"><span>or</span></div>

			<div class="audit-alt">
				<a href="/cal" data-sveltekit-reload target="_blank" rel="noopener noreferrer" class="btn-secondary">
					Book a call with me
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 16 16"
						fill="currentColor"
						class="size-3.5"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
							clip-rule="evenodd"
						/>
					</svg>
				</a>
				<a href="mailto:kunalm@duck.com" class="contact-link squiggle-link">
					kunalm@duck.com
					<svg
						xmlns="http://www.w3.org/2000/svg"
						viewBox="0 0 16 16"
						fill="currentColor"
						class="size-3.5"
						aria-hidden="true"
					>
						<path
							fill-rule="evenodd"
							d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z"
							clip-rule="evenodd"
						/>
					</svg>
				</a>
			</div>
		</div>
	</div>
	<div class="audit-back" aria-hidden="true"></div>
</section>

<style>
	@media (prefers-reduced-motion: no-preference) {
		:global(html) {
			scroll-behavior: smooth;
		}
	}

	/* Hero: matches src/routes/+page.svelte and src/routes/stack/+page.svelte */
	.hero-card {
		--pad: clamp(1.25rem, 4vw, 2rem);
		position: relative;
		isolation: isolate;
		display: grid;
		grid-template-rows: auto auto;
		width: min(100%, max(36rem, (min(100%, 77rem) - 3.5rem) * 7 / 12));
		margin: clamp(1.5rem, 4vw, 2.5rem) auto 4rem;
	}

	.stack-layer,
	.hero-surface {
		grid-column: 1;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
	}

	.hero-surface {
		grid-row: 1;
		position: relative;
		z-index: 2;
		border-bottom: none;
		filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.1));
	}

	.stack-layer {
		grid-row: 1 / 3;
		border-radius: 0 0 0.5rem 0.5rem;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
		transform-origin: top center;
	}

	.stack-layer-back {
		z-index: 0;
		transform: rotate(0.6deg) translateY(6px);
	}

	.stack-layer-front {
		z-index: 1;
		display: grid;
		grid-template-rows: subgrid;
		transform: rotate(-0.4deg) translateY(3px);
	}

	@media (max-width: 640px) {
		.stack-layer-back {
			transform: rotate(0.3deg) translateY(6px);
		}

		.stack-layer-front {
			transform: rotate(-0.2deg) translateY(3px);
		}
	}

	.color-bar {
		display: flex;
		height: 6px;
	}

	.color-bar span {
		flex: 1;
	}

	.hero-body {
		padding: calc(var(--pad) + 0.5rem) var(--pad) 2rem;
	}

	.home-link {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		margin-bottom: 0.5rem;
		color: #e76f51 !important;
		font-weight: 600 !important;
	}

	.polaroid {
		position: absolute;
		z-index: 15;
		top: 1.5rem;
		right: 1.25rem;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
	}

	.postcard {
		display: block;
		font-size: 8px;
		padding: 1em 1em 3.5em;
		background: #fff;
	}

	.postcard img {
		display: block;
		width: 12em;
		height: 12em;
		object-fit: cover;
	}

	@media (max-width: 767px) {
		.polaroid {
			top: 1.25rem;
			right: 1rem;
		}

		.postcard {
			font-size: 7px;
		}

		.hero-name {
			display: flex;
			flex-direction: column;
			justify-content: flex-end;
			min-height: 6.5rem;
			padding-right: 7rem;
		}
	}

	@media (min-width: 768px) {
		.polaroid {
			top: 1.75rem;
			right: -1.25rem;
		}

		.hero-body {
			padding-right: calc(var(--pad) + 5.5rem);
		}
	}

	.tear {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -8px;
		height: 16px;
		z-index: 10;
	}

	.hero-footer {
		grid-row: 2;
		padding: calc(1.25rem + 8px) var(--pad) var(--pad);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1rem;
	}

	/* Shared buttons & links */
	.btn-primary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.375rem;
		padding: 0.55rem 1.1rem;
		background: #e76f51;
		border: 1px solid #e76f51;
		border-radius: 0.375rem;
		color: #ffffff !important;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.75rem;
		font-weight: 700 !important;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		text-decoration: none;
		cursor: pointer;
		transition: background-color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;
	}

	.btn-primary:hover:not(:disabled) {
		background: #d4532a;
		border-color: #d4532a;
	}

	.btn-primary:disabled {
		opacity: 0.65;
		cursor: wait;
	}

	.btn-secondary {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.375rem;
		padding: 0.55rem 1.1rem;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0.375rem;
		color: var(--text-primary) !important;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.75rem;
		font-weight: 700 !important;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		text-decoration: none;
		transition: border-color 0.2s ease, color 0.2s ease;
	}

	.btn-secondary:hover {
		border-color: #e76f51;
		color: #e76f51 !important;
	}

	.contact-link {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.75rem;
		font-weight: 600 !important;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-secondary) !important;
		margin-left: auto;
	}

	.contact-link:hover {
		color: #e76f51 !important;
	}

	@media (max-width: 640px) {
		.contact-link {
			margin-left: 0;
		}
	}

	/* Section kickers */
	.kicker {
		margin: 0 0 1.5rem;
		text-align: center;
		color: #e76f51;
		font: 700 0.8125rem / 1 ui-monospace, SFMono-Regular, Menlo, monospace;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.kicker-left {
		text-align: left;
		margin-bottom: 0.5rem;
	}

	/* Docs screenshot gallery: 2 columns on desktop with the 5th card centered */
	.docs-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1.75rem;
	}

	.doc-card {
		display: flex;
		flex-direction: column;
		width: 100%;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0.5rem;
		overflow: hidden;
		text-decoration: none;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
		transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1),
			border-color 0.2s ease,
			box-shadow 0.25s ease;
	}

	@media (min-width: 768px) {
		.doc-card {
			width: calc((100% - 1.75rem) / 2);
		}
	}

	.doc-card:hover {
		transform: translateY(-3px);
		border-color: #d1d5db;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
	}

	.doc-card:focus-visible {
		outline: 2px solid var(--accent-color);
		outline-offset: 4px;
	}

	.doc-shot {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		background: #fafaf8;
		border-bottom: 1px solid var(--border-color);
	}

	.doc-shot img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top center;
		transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.doc-card:hover .doc-shot img {
		transform: scale(1.015);
	}

	.doc-meta {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.9rem 1.15rem;
	}

	.doc-name {
		font-size: 1.25rem;
		line-height: 1.3;
		color: var(--text-primary) !important;
		font-weight: 500 !important;
	}

	.doc-url {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.75rem;
		font-weight: 600 !important;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--text-secondary) !important;
		white-space: nowrap;
		transition: color 0.2s ease;
	}

	.doc-card:hover .doc-url {
		color: #e76f51 !important;
	}

	/* Manual audit & contact card */
	.audit-section {
		position: relative;
		isolation: isolate;
		width: min(100%, 42rem);
		margin: 0 auto 4rem;
		scroll-margin-top: 2rem;
	}

	.audit-card {
		position: relative;
		z-index: 2;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0 0 0.5rem 0.5rem;
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
	}

	.audit-back {
		position: absolute;
		inset: 0;
		z-index: 1;
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0 0 0.5rem 0.5rem;
		transform: rotate(-0.5deg) translateY(4px);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
	}

	.audit-body {
		padding: clamp(1.5rem, 4vw, 2.25rem);
	}

	.audit-heading {
		font-size: clamp(1.85rem, 4vw, 2.4rem);
		line-height: 1.15;
		margin: 0 0 0.6rem;
		color: var(--text-primary);
	}

	.audit-copy {
		font-size: 1.0625rem;
		line-height: 1.55;
		color: var(--text-secondary);
		margin-bottom: 1.5rem;
	}

	.audit-form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.form-grid {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.9rem;
	}

	@media (min-width: 640px) {
		.form-grid {
			grid-template-columns: 1fr 1fr;
		}
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.375rem;
	}

	.field-label {
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: var(--text-secondary);
	}

	.field-input {
		width: 100%;
		padding: 0.6rem 0.8rem;
		background: transparent;
		border: 1px solid var(--border-color);
		border-radius: 0.375rem;
		font-size: 0.9375rem;
		color: var(--text-primary);
		transition: border-color 0.2s ease, box-shadow 0.2s ease;
	}

	.field-input::placeholder {
		color: var(--text-muted);
	}

	.field-input:focus {
		outline: none;
		border-color: #e76f51;
		box-shadow: 0 0 0 2px rgba(231, 111, 81, 0.2);
	}

	.audit-error {
		font-size: 0.875rem;
		color: #b91c1c;
	}

	.form-actions {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding-top: 0.25rem;
	}

	.audit-success {
		padding: 1rem 1.15rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-color);
		border-radius: 0.375rem;
	}

	.audit-status-title {
		font-family: 'Fraunces', Georgia, serif;
		font-size: 1.25rem;
		margin-bottom: 0.25rem;
		color: var(--text-primary);
	}

	.audit-status-text {
		font-size: 0.9375rem;
		line-height: 1.5;
		color: var(--text-secondary);
	}

	.audit-status-actions {
		margin-top: 0.9rem;
	}

	.audit-divider {
		position: relative;
		text-align: center;
		margin: 1.5rem 0 1.25rem;
	}

	.audit-divider::before {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: 50%;
		height: 1px;
		background: var(--border-color);
	}

	.audit-divider span {
		position: relative;
		padding: 0 0.75rem;
		background: var(--bg-card);
		font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
		font-size: 0.7rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--text-muted);
	}

	.audit-alt {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
	}
</style>
