<script lang="ts">
	import { onMount } from 'svelte';
	import DocsSkeleton from '$lib/components/DocsSkeleton.svelte';
	import DocsToolkit from '$lib/components/DocsToolkit.svelte';
	import DocsWorkCarousel from '$lib/components/DocsWorkCarousel.svelte';
	import ClientLogo from '$lib/components/ClientLogo.svelte';
	import { docsService } from '$lib/docs-service';
	const email = 'kunalm@duck.com';
	let emailCopied = $state(false);
	let copyError = $state(false);
	let calendarTheme = $state('light');
	onMount(() => {
		const syncTheme = () => { calendarTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light'; };
		syncTheme();
		const observer = new MutationObserver(syncTheme);
		observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
		return () => observer.disconnect();
	});
	async function copyEmail() {
		try { await navigator.clipboard.writeText(email); emailCopied = true; copyError = false; }
		catch { copyError = true; emailCopied = false; }
	}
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
			<h2 id="clients-title">I’ve written docs for</h2>
			<ul class="client-logos">{#each docsService.clientExamples as client}<li><a href={client.href} target="_blank" rel="noopener noreferrer" aria-label={`${client.name} documentation (opens in a new tab)`}><ClientLogo {client} /></a></li>{/each}</ul>
		</section>

		<section class="deliverables section" aria-labelledby="deliverables-title">
			<h2 id="deliverables-title">The whole docs toolkit.</h2>
			<p class="section-hint">What you’ll take away. A few interactive previews.</p>
			<DocsToolkit />
		</section>

		<section class="process section" aria-labelledby="process-title">
			<div class="letter">
				<h2 id="process-title">How This Works</h2>
				<div class="letter-body"><p class="placeholder-note">[A short note from Kunal about the way he works.]</p><ol><li><span>[The first step, in your words.]</span></li><li><span>[What happens next.]</span></li><li><span>[What a good handover looks like.]</span></li></ol></div>
				<span class="signature">— Kunal</span>
			</div>
		</section>

		<section id="examples" class="work section" aria-labelledby="work-title">
			<h2 id="work-title">Previous work</h2>
			<DocsWorkCarousel />
		</section>

		<section id="contact" class="contact section" aria-labelledby="contact-title">
			<span id="review" class="anchor-alias" aria-hidden="true"></span><span id="audit" class="anchor-alias" aria-hidden="true"></span>
			<h2 id="contact-title">Let’s get started.</h2>
			<button class="email-box" type="button" onclick={copyEmail} aria-label={`Copy ${email} to clipboard`}><span class="email-address">{email}</span><span class="email-copy-label">{emailCopied ? 'Copied' : 'Click to copy'}<svg viewBox="0 0 24 24" aria-hidden="true">{#if emailCopied}<path d="m5 12 4 4L19 6" />{:else}<rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4" />{/if}</svg></span></button>
			<p class="copy-status" role="status">{copyError ? 'Couldn’t copy. You can select and copy the address above.' : emailCopied ? 'Email address copied to clipboard.' : ''}</p>
			<div class="calendar-embed"><iframe src={`https://cal.com/kunalm/30?embed=true&embedType=inline&layout=month_view&theme=${calendarTheme}`} title="Schedule a 30-minute call with Kunal Mishra" loading="lazy"></iframe></div>
		</section>
	</main>
</div>

<style>
	.docs-page { max-width: 1040px; margin: 0 auto; color: var(--text-primary); text-align: center; }
	.docs-page :is(h1, h2, p, ul, li, figure) { margin: 0; }
	.docs-page a { color: inherit !important; font-weight: 500 !important; text-decoration: none; }
	.docs-page :is(a, button):focus-visible { outline: 2px solid var(--accent-color); outline-offset: 5px; }
	.docs-page :is(section[id], main) { scroll-margin-top: 32px; }
	.skip-link { position: absolute; top: 12px; left: -10000px; padding: 10px 16px; background: var(--bg-card); z-index: 5; }
	.skip-link:focus { left: 16px; }
	.docs-header { padding: 24px 0; text-align: left; }
	.docs-page .name { font: 500 25px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.9px; }
	.name:hover { text-decoration: underline wavy; text-underline-offset: 5px; }
	.hero { padding-top: 21px; }
	h1 { font: 500 clamp(39px, 5.3vw, 69px)/1.06 'Fraunces', Georgia, serif; letter-spacing: -.055em; }
	h1 em { font-weight: 450; }
	.docs-page .intro { max-width: 580px; margin: 20px auto 0; color: var(--text-secondary); font: 18px/1.6 'Inter', sans-serif; }
	.docs-page .hero-preview { position: relative; max-width: 1040px; height: 345px; overflow: hidden; margin: 33px auto 0; }
	.handwritten { position: absolute; right: 6px; bottom: 32px; width: 194px; transform: rotate(-8deg); font: 22px/1.4 'Shantell Sans', cursive; color: #596947; text-align: center; }
	.handwritten span { display: block; }
	.handwritten svg { display: block; width: 185px; height: 18px; margin: -1px auto 0; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; fill: none; }
	.proof { padding: 27px 0 0; border-top: 1px solid var(--border-color); }
	.proof h2 { color: var(--text-secondary); font: 600 14px/1.5 monospace; letter-spacing: .09em; text-transform: uppercase; }
	.docs-page .client-logos { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 22px 45px; padding: 0; margin-top: 19px; list-style: none; }
	.client-logos a { display: flex; min-height: 35px; align-items: center; justify-content: center; }
	.client-logos a:hover { opacity: .7; }
	.section { margin-top: 100px; }
	.section > h2 { font: 500 clamp(30px, 3.7vw, 43px)/1.15 'Fraunces', Georgia, serif; letter-spacing: -1.4px; margin-bottom: 31px; }
	.deliverables > h2 { margin-bottom: 11px; }
	.docs-page .section-hint { margin-bottom: 31px; color: var(--text-secondary); font-size: 12px; line-height: 1.6; }
	.process { padding: 0 25px; }
	.letter { position: relative; max-width: 690px; margin: 0 auto; padding: 43px 56px 40px; border: 1px solid #deddd3; border-radius: 2px 5px 4px 3px; background: #faf9f2; box-shadow: 3px 4px 0 #eeede5, 3px 4px 0 1px #deddd3, 0 15px 35px #00000004; transform: rotate(-.6deg); text-align: left; }
	.letter::before { content: ''; position: absolute; top: -13px; left: calc(50% - 44px); width: 88px; height: 25px; transform: rotate(3deg); background: #e5ddc680; border: 1px solid #e2d9bd66; }
	.letter h2 { font: 500 25px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.8px; }
	.letter-body { margin-top: 23px; font: 15px/1.85 'Inter', sans-serif; color: #575d50; }
	.docs-page .letter-body p { font: inherit; }
	.letter-body ol { list-style: none; counter-reset: process; padding: 0; margin: 24px 0 0; }
	.letter-body li { counter-increment: process; display: flex; gap: 18px; padding: 16px 0; border-top: 1px solid #deddd3; }
	.letter-body li::before { content: counter(process, decimal-leading-zero); color: var(--accent-color); font: 11px/2.5 monospace; }
	.signature { display: block; margin-top: 22px; color: #575d50; font: 18px 'Shantell Sans', cursive; }
	.contact { position: relative; padding-bottom: 80px; }
	.contact > h2 { margin-bottom: 15px; }
	.email-box { display: flex; align-items: center; justify-content: space-between; gap: 24px; width: min(100%, 490px); margin: 30px auto 0; padding: 22px 25px; background: var(--bg-card); border: 1px solid var(--border-color); border-radius: 8px; cursor: pointer; color: var(--text-primary); }
	.email-box:hover { border-color: var(--text-secondary); }
	.email-address { font: 500 21px/1.3 'Fraunces', Georgia, serif; user-select: text; }
	.email-copy-label { display: flex; align-items: center; gap: 8px; font: 10px 'Inter', sans-serif; color: var(--text-secondary); }
	.email-copy-label svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
	.docs-page .copy-status { min-height: 18px; margin: 10px 0 20px; font: 11px/1.5 'Inter', sans-serif; color: var(--text-secondary); }
	.calendar-embed { overflow: hidden; border: 1px solid var(--border-color); border-radius: 12px; background: var(--bg-card); }
	.calendar-embed iframe { display: block; width: 100%; height: 720px; border: 0; }
	.anchor-alias { position: absolute; top: 0; scroll-margin-top: 32px; }
	:global(html.dark) .handwritten { color: #b8cba5; }
	:global(html.dark) .letter { background: #1b2834; border-color: #465047; box-shadow: 3px 4px 0 #17222d, 3px 4px 0 1px #465047, 0 15px 35px #0000000a; }
	:global(html.dark) .letter::before { background: #68706466; border-color: #82907733; }
	:global(html.dark) :is(.letter-body, .signature) { color: #c5cbbd; }
	:global(html.dark) .letter-body li { border-color: #465047; }
	@media (max-width: 800px) {
		.docs-page .client-logos { gap: 19px 27px; }
		.section { margin-top: 76px; }
	}
	@media (max-width: 600px) {
		.docs-header { padding: 21px 0; }
		.docs-page .name { font-size: 23px; }
		.hero { padding-top: 16px; }
		h1 { font-size: clamp(35px, 8vw, 46px); line-height: 1.1; letter-spacing: -2px; }
		.docs-page .intro { margin-top: 17px; font-size: 16px; }
		.docs-page .hero-preview { margin-top: 26px; height: 230px; }
		.handwritten { right: 5px; bottom: 9px; width: 143px; font-size: 16px; }
		.handwritten svg { width: 140px; height: 14px; }
		.proof { padding-top: 23px; }
		.proof h2 { font-size: 12px; }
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
		.contact { padding-bottom: 45px; }
		.email-box { padding: 19px 16px; gap: 12px; }
		.email-address { font-size: 20px; }
		.email-copy-label { font-size: 9px; gap: 5px; }
		.calendar-embed iframe { height: 1050px; }
	}
</style>
