<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';
	import DocsSkeleton from '$lib/components/DocsSkeleton.svelte';
	import DocsToolkit from '$lib/components/DocsToolkit.svelte';
	import DocsWorkCarousel from '$lib/components/DocsWorkCarousel.svelte';
	import ClientLogo from '$lib/components/ClientLogo.svelte';
	import { docsService } from '$lib/docs-service';
	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);
	const error = $derived(form && 'error' in form ? form.error : null);
	const submitted = $derived(form && 'submitted' in form ? form : null);
</script>

<svelte:head>
	<title>Docs for Developers and Their Coding Agents · Kunal Mishra</title>
	<meta name="description" content="I write and revamp docs for devtool teams. Quickstarts, API references and agent-readable pages. By Kunal Mishra." />
	<link rel="canonical" href="https://www.kunalm.com/docs" />
	<meta property="og:title" content="Docs for Developers and Their Coding Agents." />
	<meta property="og:description" content="Documentation for devtool teams. By Kunal Mishra." />
	<meta property="og:url" content="https://www.kunalm.com/docs" />
	<meta property="og:type" content="website" />
</svelte:head>

<div class="docs-page">
	<a class="skip-link" href="#main-content">Skip to content</a>
	<header class="docs-header"><a href="/" class="name">Kunal Mishra</a></header>
	<main id="main-content">
		<section class="hero" aria-labelledby="docs-title">
			<h1 id="docs-title">Docs for Developers<br /><em>and Their Coding Agents.</em></h1>
			<p class="intro">I write and revamp docs for devtool teams.</p>
			<figure class="hero-preview" aria-label="Documentation layout preview">
				<DocsSkeleton />
				<figcaption class="handwritten"><span>less guessing,</span><span>more building.</span><svg viewBox="0 0 200 18" aria-hidden="true"><path d="M5 10C47 2 102 4 183 6M16 15c57-9 112-7 177-5"></path></svg></figcaption>
			</figure>
		</section>

		<section class="proof" aria-labelledby="clients-title">
			<h2 id="clients-title">Docs I’ve built for</h2>
			<ul class="client-logos">{#each docsService.clientExamples as client}<li><a href={client.href} target="_blank" rel="noopener noreferrer" aria-label={`${client.name} documentation (opens in a new tab)`}><ClientLogo {client} /></a></li>{/each}</ul>
		</section>

		<section class="deliverables section" aria-labelledby="deliverables-title">
			<h2 id="deliverables-title">The whole docs toolkit.</h2>
			<p class="section-hint">Small previews. Go on, click around.</p>
			<DocsToolkit />
		</section>

		<section class="process section" aria-labelledby="process-title">
			<div class="letter">
				<span class="letter-label">A note on the process</span>
				<h2 id="process-title">I start by using your product.</h2>
				<div class="letter-body"><p>I go through setup, build something, and note where I get stuck.</p><p>Then, an onboarding call. I ask questions, we pick the journeys that matter, and I rewrite the docs around them.</p><p>Before I hand them over, I test the steps again.<br />For developers and their coding agents.</p></div>
				<span class="signature">— Kunal</span>
			</div>
		</section>

		<section id="examples" class="work section" aria-labelledby="work-title">
			<h2 id="work-title">A few pages I’ve shipped.</h2>
			<DocsWorkCarousel />
		</section>

		<section id="contact" class="contact section" aria-labelledby="contact-title">
			<span id="review" class="anchor-alias" aria-hidden="true"></span><span id="audit" class="anchor-alias" aria-hidden="true"></span>
			<h2 id="contact-title">Let’s get started.</h2>
			<p class="contact-intro">Enter the link to your docs and your email address.</p>
			<form method="POST" use:enhance={() => { submitting = true; return async ({ update }) => { try { await update({ reset: false }); } finally { submitting = false; } }; }}>
				<div class="form-fields"><label>Your docs<input name="docsUrl" type="text" inputmode="url" autocomplete="url" placeholder="docs.yourcompany.com" required maxlength="2048" value={form?.docsUrl ?? ''} aria-describedby={error ? 'form-error' : undefined} /></label><label>Your email<input name="email" type="email" autocomplete="email" placeholder="you@yourcompany.com" required maxlength="254" value={form?.email ?? ''} aria-describedby={error ? 'form-error' : undefined} /></label></div>
				{#if error}<p id="form-error" class="form-error" role="alert">{error}</p>{/if}
				<button type="submit" class="contact-button" disabled={submitting}>{submitting ? 'Getting things ready…' : 'Get started'}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13m-5-5 5 5-5 5"></path></svg></button>
				{#if submitted}<div class="form-result" role="status">{#if submitted.delivered}<p>Got it. I’ll be in touch.</p>{:else}<p>Your email draft is ready. Nothing has been sent yet.</p><a class="draft-link" href={submitted.mailtoUrl}>Open email draft <span aria-hidden="true">↗</span></a>{/if}</div>{:else}<p class="form-note">If direct delivery isn’t available, you’ll get an email draft.</p>{/if}
			</form>
			<div class="contact-links"><a href="/cal" data-sveltekit-reload>Book a call <span aria-hidden="true">↗</span></a><span class="contact-divider" aria-hidden="true">/</span><a href="mailto:kunalm@duck.com">Send an email <span aria-hidden="true">↗</span></a></div>
		</section>
	</main>
</div>

<style>
	.docs-page { max-width: 1040px; margin: 0 auto; color: var(--text-primary); text-align: center; }
	.docs-page :is(h1, h2, p, ul, li, figure) { margin: 0; }
	.docs-page a { color: inherit !important; font-weight: 500 !important; text-decoration: none; }
	.docs-page :is(a, button, input):focus-visible { outline: 2px solid var(--accent-color); outline-offset: 5px; }
	.docs-page :is(section[id], main) { scroll-margin-top: 32px; }
	.skip-link { position: absolute; top: 12px; left: -10000px; padding: 10px 16px; background: var(--bg-card); z-index: 5; }
	.skip-link:focus { left: 16px; }
	.docs-header { padding: 24px 0; text-align: left; }
	.docs-page .name { font: 500 25px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.9px; }
	.name:hover, .contact-links a:hover { text-decoration: underline wavy; text-underline-offset: 5px; }
	.hero { padding-top: 21px; }
	h1 { font: 500 clamp(39px, 5.3vw, 69px)/1.06 'Fraunces', Georgia, serif; letter-spacing: -.055em; }
	h1 em { font-weight: 450; }
	.docs-page .intro { max-width: 400px; margin: 20px auto 0; color: var(--text-secondary); font: 14px/1.6 'Inter', sans-serif; }
	.docs-page .hero-preview { position: relative; max-width: 1010px; margin: 33px auto 0; }
	.handwritten { position: absolute; right: 6px; bottom: 32px; width: 194px; transform: rotate(-8deg); font: 22px/1.4 'Shantell Sans', cursive; color: #596947; text-align: center; }
	.handwritten span { display: block; }
	.handwritten svg { display: block; width: 185px; height: 18px; margin: -1px auto 0; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; fill: none; }
	.proof { padding: 25px 0 27px; margin-top: 30px; border-block: 1px solid var(--border-color); }
	.proof h2 { color: var(--text-secondary); font: 11px/1.5 'Inter', sans-serif; letter-spacing: .02em; }
	.docs-page .client-logos { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 22px 45px; padding: 0; margin-top: 19px; list-style: none; }
	.client-logos a { display: flex; min-height: 35px; align-items: center; justify-content: center; }
	.client-logos a:hover { opacity: .7; }
	.section { margin-top: 100px; }
	.section > h2 { font: 500 clamp(30px, 3.7vw, 43px)/1.15 'Fraunces', Georgia, serif; letter-spacing: -1.4px; margin-bottom: 31px; }
	.deliverables > h2 { margin-bottom: 11px; }
	.docs-page .section-hint { margin-bottom: 31px; color: var(--text-secondary); font-size: 12px; line-height: 1.6; }
	.process { padding: 0 25px; }
	.letter { position: relative; max-width: 690px; margin: 0 auto; padding: 43px 56px 40px; border: 1px solid #deddd3; border-radius: 2px 5px 4px 3px; background: #faf9f2; box-shadow: 3px 4px 0 #eeede5, 3px 4px 0 1px #deddd3, 0 15px 35px #00000004; transform: rotate(-.6deg); }
	.letter::before { content: ''; position: absolute; top: -13px; left: calc(50% - 44px); width: 88px; height: 25px; transform: rotate(3deg); background: #e5ddc680; border: 1px solid #e2d9bd66; }
	.letter-label { display: block; color: var(--text-secondary); font: 9px/1.4 'Inter', sans-serif; text-transform: uppercase; letter-spacing: 1.5px; }
	.letter h2 { margin-top: 17px; font: 500 26px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.8px; }
	.letter-body { margin-top: 24px; font: 16px/1.85 'Shantell Sans', cursive; color: #575d50; }
	.docs-page .letter-body p { font: inherit; margin-top: 14px; }
	.signature { display: block; margin-top: 22px; color: #575d50; font: 18px 'Shantell Sans', cursive; }
	.contact { position: relative; padding-bottom: 80px; }
	.contact > h2 { margin-bottom: 15px; }
	.docs-page .contact-intro { font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
	form { max-width: 660px; margin: 29px auto 0; }
	.form-fields { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; }
	label { display: grid; gap: 8px; font: 500 11px/1.5 'Inter', sans-serif; }
	input { width: 100%; min-width: 0; padding: 13px 14px; border: 1px solid #d7d9cf; border-radius: 6px; background: var(--bg-card); color: var(--text-primary); font: 12px/1.5 'Inter', sans-serif; box-shadow: inset 0 1px 3px #00000004; }
	input::placeholder { color: #7c8378; opacity: 1; }
	.contact-button { display: inline-flex; align-items: center; justify-content: center; gap: 25px; margin-top: 19px; min-width: 165px; padding: 13px 20px; border: 1px solid transparent; border-radius: 6px; background: #b85032; color: #fff; font: 500 12px/1.5 'Inter', sans-serif; cursor: pointer; transition: background .15s; }
	.contact-button:hover:not(:disabled) { background: #9f4028; }
	.contact-button:disabled { cursor: wait; opacity: .7; }
	.contact-button svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.3; }
	.docs-page .form-note { margin-top: 13px; color: var(--text-secondary); font-size: 10px; line-height: 1.6; }
	.docs-page .form-error { margin-top: 13px; color: #b33326; font-size: 12px; line-height: 1.5; }
	.form-result { margin-top: 18px; padding: 15px; border: 1px solid var(--border-color); border-radius: 6px; }
	.form-result p { font-size: 12px; line-height: 1.6; }
	.docs-page .draft-link { display: inline-block; margin-top: 10px; font-size: 12px; text-decoration: underline; text-underline-offset: 3px; }
	.contact-links { display: flex; justify-content: center; align-items: center; gap: 20px; margin-top: 27px; font-size: 12px; }
	.contact-links a > span { padding-left: 3px; font-size: 11px; }
	.contact-divider { color: var(--text-muted); font-size: 11px; }
	.anchor-alias { position: absolute; top: 0; scroll-margin-top: 32px; }
	:global(html.dark) .handwritten { color: #b8cba5; }
	:global(html.dark) .letter { background: #1b2834; border-color: #465047; box-shadow: 3px 4px 0 #17222d, 3px 4px 0 1px #465047, 0 15px 35px #0000000a; }
	:global(html.dark) .letter::before { background: #68706466; border-color: #82907733; }
	:global(html.dark) :is(.letter-body, .signature) { color: #c5cbbd; }
	:global(html.dark) input { border-color: var(--border-color); }
	:global(html.dark) input::placeholder { color: #a2acb8; }
	:global(html.dark) .contact-button { background: #f4a17e; color: #182230; }
	:global(html.dark) .contact-button:hover:not(:disabled) { background: #f7b598; }
	:global(html.dark) .form-error { color: #ffb2a8; }
	@media (max-width: 800px) {
		.docs-page .client-logos { gap: 19px 27px; }
		.section { margin-top: 76px; }
	}
	@media (max-width: 600px) {
		.docs-header { padding: 21px 0; }
		.docs-page .name { font-size: 23px; }
		.hero { padding-top: 16px; }
		h1 { font-size: clamp(35px, 8vw, 46px); line-height: 1.1; letter-spacing: -2px; }
		.docs-page .intro { margin-top: 17px; font-size: 12px; }
		.docs-page .hero-preview { margin-top: 26px; }
		.handwritten { right: 5px; bottom: 9px; width: 143px; font-size: 16px; }
		.handwritten svg { width: 140px; height: 14px; }
		.proof { margin-top: 26px; padding: 21px 0; }
		.docs-page .client-logos { gap: 17px 23px; margin-top: 17px; }
		.client-logos li { max-width: 125px; }
		.client-logos li :global(.client-logo) { max-width: 120px; }
		.section > h2 { font-size: 32px; letter-spacing: -1.2px; }
		.section { margin-top: 65px; }
		.process { padding: 0 5px; }
		.letter { padding: 34px 23px 29px; }
		.letter h2 { font-size: 25px; }
		.letter-body { font-size: 14px; line-height: 1.85; }
		.signature { margin-top: 19px; font-size: 16px; }
		.form-fields { grid-template-columns: 1fr; gap: 16px; }
		.contact-intro { max-width: 270px; margin-inline: auto !important; }
		.contact { padding-bottom: 45px; }
		.contact-button { width: 100%; }
		input { font-size: 16px; padding: 11px 13px; }
	}
	@media (prefers-reduced-motion: reduce) { .contact-button { transition: none; } }
</style>
