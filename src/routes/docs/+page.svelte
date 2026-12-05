<script lang="ts">
	import DocsSkeleton from '$lib/components/DocsSkeleton.svelte';
	import { docsService } from '$lib/docs-service';

	const deliverables = [
		{ title: 'Quickstarts', kind: 'page' },
		{ title: 'Navigation', kind: 'navigation' },
		{ title: 'Cookbooks', kind: 'cards' },
		{ title: 'API reference', kind: 'reference' },
		{ title: 'Agent-readable pages', kind: 'agent' },
		{ title: 'Skills', kind: 'skills' },
		{ title: 'Setup prompts', kind: 'prompt' },
		{ title: 'Installation wizards', kind: 'wizard' }
	] as const;
</script>

<svelte:head>
	<title>Docs for humans & agents · Kunal Mishra</title>
	<meta name="description" content="I write and revamp documentation for devtool teams. Quickstarts, cookbooks, API reference, agent-readable pages and more." />
	<link rel="canonical" href="https://www.kunalm.com/docs" />
	<meta property="og:title" content="Docs for humans. And their agents." />
	<meta property="og:description" content="Documentation for devtool teams. By Kunal Mishra." />
	<meta property="og:url" content="https://www.kunalm.com/docs" />
	<meta property="og:type" content="website" />
</svelte:head>

<div class="docs-page">
	<a class="skip-link" href="#main-content">Skip to content</a>
	<header class="docs-header"><a href="/" class="name">Kunal Mishra</a></header>
	<main id="main-content">
		<section class="hero" aria-labelledby="docs-title">
			<h1 id="docs-title">Docs for humans.<br /><em>And their agents.</em></h1>
			<p class="intro">I write and revamp docs for devtool teams.</p>
			<figure class="hero-preview">
				<DocsSkeleton large />
				<figcaption class="handwritten">less guessing. more building.</figcaption>
			</figure>
		</section>

		<section class="proof" aria-labelledby="clients-title">
			<h2 id="clients-title">Docs I’ve built for</h2>
			<ul class="client-logos">
				{#each docsService.clientExamples as client}
					<li><a href={client.href} target="_blank" rel="noopener noreferrer" aria-label={`${client.name} documentation (opens in a new tab)`}>
						<img src={client.logo} alt={client.name} class="brand {client.brand}" style:width={`${client.logoWidth}px`} height="30" />
					</a></li>
				{/each}
			</ul>
		</section>

		<section class="deliverables section" aria-labelledby="deliverables-title">
			<h2 id="deliverables-title">The whole docs toolkit.</h2>
			<ul class="feature-grid">
				{#each deliverables as item}
					<li class="feature-card">
						<DocsSkeleton kind={item.kind} />
						<h3>{item.title}</h3>
					</li>
				{/each}
			</ul>
		</section>

		<section id="examples" class="work section" aria-labelledby="work-title">
			<h2 id="work-title">A few pages I’ve shipped.</h2>
			<div class="work-grid">
				{#each docsService.clientExamples as client}
					<a class="work-card" href={client.href} target="_blank" rel="noopener noreferrer" aria-label={`View ${client.name} documentation (opens in a new tab)`}>
						<div class="work-brand"><img src={client.logo} alt={client.name} class="brand {client.brand}" style:width={`${client.logoWidth}px`} height="30" loading="lazy" /></div>
						<div class="work-window"><img src={client.image} width="1440" height="900" loading="lazy" alt={`${client.name} documentation website`} /></div>
					</a>
				{/each}
			</div>
		</section>

		<section id="contact" class="contact section" aria-labelledby="contact-title">
			<span id="review" class="anchor-alias" aria-hidden="true"></span>
			<span id="audit" class="anchor-alias" aria-hidden="true"></span>
			<h2 id="contact-title">Contact me.</h2>
			<div class="contact-links">
				<a href="/cal" class="contact-button" data-sveltekit-reload>Book a call</a>
				<a href="mailto:kunalm@duck.com" class="email-link">Send an email</a>
			</div>
		</section>
	</main>
</div>

<style>
	.docs-page { max-width: 1040px; margin: 0 auto; color: var(--text-primary); text-align: center; }
	.docs-page :is(h1, h2, h3, p, ul, li, figure) { margin: 0; }
	.docs-page a { color: inherit !important; font-weight: 500 !important; text-decoration: none; }
	.docs-page a:focus-visible { outline: 2px solid var(--accent-color); outline-offset: 6px; }
	.docs-page :is(section[id], main) { scroll-margin-top: 32px; }
	.skip-link { position: absolute; top: 12px; left: -10000px; padding: 10px 16px; background: var(--bg-card); z-index: 5; }
	.skip-link:focus { left: 16px; }
	.docs-header { padding: 26px 0; text-align: left; }
	.docs-page .name { font: 500 25px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.9px; }
	.name:hover, .email-link:hover { text-decoration: underline wavy; text-underline-offset: 5px; }
	.hero { padding-top: 28px; }
	h1 { font: 500 clamp(44px, 5.7vw, 76px)/1.04 'Fraunces', Georgia, serif; letter-spacing: -.055em; }
	h1 em { font-weight: 450; }
	.docs-page .intro { margin-top: 20px; font-size: 17px; line-height: 1.6; color: var(--text-secondary); }
	.docs-page .hero-preview { max-width: 510px; margin: 30px auto 0; }
	.hero-preview figcaption { margin-top: 18px; font-size: 18px; color: var(--text-secondary); }
	.proof { margin: 40px auto 0; }
	.proof h2 { font: 500 12px/1.5 Inter, sans-serif; color: var(--text-secondary); letter-spacing: .08em; text-transform: uppercase; }
	.client-logos { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 16px 28px; list-style: none; padding: 0; margin-top: 18px !important; }
	.client-logos li { display: flex; justify-content: center; align-items: center; width: 116px; }
	.client-logos a { display: flex; width: 100%; min-width: 0; min-height: 40px; align-items: center; justify-content: center; }
	.brand { display: block; height: 30px; max-width: 100%; object-fit: contain; }
	.client-logos .brand { filter: grayscale(1); }
	.brand.skyvern, .client-logos .brand.skyvern { filter: grayscale(1) brightness(.2); }
	:global(html.dark) .brand.agentmail, :global(html.dark) .brand.xpander { filter: grayscale(1) invert(1); }
	:global(html.dark) .brand.skyvern { filter: grayscale(1); }
	.section { margin-top: 105px; }
	.section > h2 { margin-bottom: 32px; font: 500 clamp(28px, 3.3vw, 38px)/1.15 'Fraunces', Georgia, serif; letter-spacing: -.035em; }
	.feature-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; padding: 0; list-style: none; }
	.feature-card { min-width: 0; padding: 20px 18px 22px; border: 1px solid var(--border-color); background: var(--bg-card); border-radius: 5px; box-shadow: 0 2px 3px #00000004; }
	.feature-card h3 { margin-top: 20px; font: 500 15px/1.5 Inter, sans-serif; letter-spacing: -.025em; }
	.work-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
	.work-card { min-width: 0; display: block; padding: 0 20px 20px; border: 1px solid var(--border-color); border-radius: 7px; background: var(--bg-card); box-shadow: 0 2px 5px #00000005; transition: border-color .2s; }
	.work-card:last-child { grid-column: 1 / -1; width: calc((100% - 24px) / 2); justify-self: center; }
	.work-card:hover { border-color: var(--text-muted); }
	.work-brand { height: 76px; display: flex; align-items: center; justify-content: center; }
	.work-window { position: relative; overflow: hidden; border-radius: 4px; background: var(--bg-primary); }
	.work-window > img { display: block; width: 100%; height: auto; aspect-ratio: 8 / 5; object-fit: cover; }
	.work-window::after { content: ''; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 3px 12px #00000024, inset 0 0 0 1px #00000012; pointer-events: none; }
	.contact { position: relative; padding: 0 0 92px; }
	.contact-links { display: flex; align-items: center; justify-content: center; gap: 28px; }
	.docs-page .contact-button { padding: 13px 25px; background: var(--text-primary); color: var(--bg-card) !important; font-size: 15px; border-radius: 4px; transition: opacity .2s; }
	.contact-button:hover { opacity: .8; }
	.email-link { font-size: 15px; }
	.anchor-alias { position: absolute; top: 0; }
	@media (max-width: 760px) {
		.docs-header { padding: 24px 0; }
		.hero { padding-top: 20px; }
		.hero-preview { width: min(100%, 460px); }
		.section { margin-top: 76px; }
		.feature-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
		.work-grid { gap: 16px; }
		.work-card { padding: 0 12px 12px; }
		.work-card:last-child { width: calc((100% - 16px) / 2); }
		.work-brand { height: 64px; }
	}
	@media (max-width: 480px) {
		.docs-page .name { font-size: 23px; }
		.hero { padding-top: 14px; }
		h1 { font-size: clamp(38px, 11vw, 48px); }
		.docs-page .intro { max-width: 270px; margin: 16px auto 0; font-size: 15px; }
		.docs-page .hero-preview { margin-top: 25px; }
		.hero-preview figcaption { margin-top: 14px; font-size: 16px; }
		.proof { margin-top: 30px; }
		.client-logos { gap: 8px 16px; margin-top: 14px !important; }
		.client-logos li { width: 82px; }
		.client-logos .brand { max-height: 26px; }
		.section { margin-top: 65px; }
		.section > h2 { margin-bottom: 24px; }
		.feature-card { padding: 18px 12px; }
		.feature-card h3 { margin-top: 16px; font-size: 13px; }
		.work-grid { grid-template-columns: 1fr; }
		.work-card, .work-card:last-child { width: 100%; }
		.work-card { padding: 0 16px 16px; }
		.work-brand { height: 70px; }
		.contact { padding-bottom: 65px; }
		.contact-links { gap: 22px; }
	}
	@media (prefers-reduced-motion: reduce) { .work-card, .contact-button { transition: none; } }
</style>
