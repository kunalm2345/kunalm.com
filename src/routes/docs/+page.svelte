<script lang="ts">
	import me from '$lib/assets/me.jpeg';
	import { docsService } from '$lib/docs-service';
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
	let submitting = $state(false);

	const outcomes = [
		{ number: '01', title: 'Get found.', text: 'Give agents a clear path into your product. Crawlable pages, useful descriptions, and a docs structure that makes the right feature easy to find.', detail: 'Discovery & structure', symbol: '↗' },
		{ number: '02', title: 'Get understood.', text: 'Explain what every feature does, when to use it, and how it fits. No assumed context. No important details buried in a Discord thread.', detail: 'Coverage & clarity', symbol: '◎' },
		{ number: '03', title: 'Get used.', text: 'Turn “I think this works” into a working integration. Clear setup, complete examples, expected outputs, and help when something goes wrong.', detail: 'Quickstarts & examples', symbol: '↳' }
	];
	const steps = [
		{ title: 'Use the product.', text: 'I follow your setup flow and map the features, rough edges, and gaps in your current docs.' },
		{ title: 'Rewrite what matters.', text: 'We agree on the scope. I restructure and write the docs, with examples grounded in your actual product.' },
		{ title: 'Check the journey.', text: 'Review the changes together and check the key workflows for humans and agents before handoff.' }
	];
	const offers = [
		{ key: 'review' as const, name: 'Docs review', intro: 'Find the gaps before you rewrite.', items: ['Review of your current docs', 'Human & agent friction points', 'A prioritized rewrite plan'], cta: 'Review my docs' },
		{ key: 'rewrite' as const, name: 'Docs rewrite', intro: 'Make your product easier to adopt.', items: ['Docs structure & feature coverage', 'Quickstarts, guides & reference', 'Working examples & review'], cta: 'Talk about a rewrite' },
		{ key: 'ongoing' as const, name: 'Keep docs current', intro: 'Ship the docs with the product.', items: ['New feature documentation', 'Updates to existing guides', 'An agreed ongoing scope'], cta: 'Discuss ongoing work' }
	];
</script>

<svelte:head>
	<title>Docs for humans & agents · Kunal Mishra</title>
	<meta name="description" content="Documentation rewrites for AI devtool companies. Help humans and agents find your product, understand every feature, and build with it. By Kunal Mishra." />
	<link rel="canonical" href="https://www.kunalm.com/docs" />
	<meta property="og:title" content="Docs humans love. Agents can use." />
	<meta property="og:description" content="Documentation reviews and rewrites for AI devtool companies. By Kunal Mishra." />
	<meta property="og:url" content="https://www.kunalm.com/docs" />
	<meta property="og:type" content="website" />
</svelte:head>

<div class="docs-page">
	<a class="skip-link" href="#docs-main">Skip to content</a>
	<header class="docs-header">
		<a class="wordmark" href="/">kunal<span class="wordmark-slash">/</span><span class="wordmark-page">docs</span><span class="wordmark-dot">.</span></a>
		<nav aria-label="Docs service">
			<a href="#examples">Examples</a>
			<a href="#pricing">Pricing</a>
			<a class="nav-cta" href="#review">Let’s talk <span aria-hidden="true">↗</span></a>
		</nav>
	</header>

	<main id="docs-main">
		<section class="hero" aria-labelledby="docs-title">
			<div class="hero-copy">
				<p class="eyebrow"><span class="tiny-square"></span> DOCUMENTATION FOR AI DEVTOOLS</p>
				<h1 id="docs-title">Docs humans love.<br /><span class="accent-line">Agents can use.</span></h1>
				<p class="hero-description">Your next user might not open a browser.<br class="desktop-break" /> Make sure they can still use your product.</p>
				<p class="hero-detail">I rewrite your docs so humans and agents can find your product, understand every feature, and build something that works.</p>
				<div class="hero-actions">
					<a class="button primary" href="#review">Get my docs reviewed <span aria-hidden="true">↗</span></a>
					<a class="text-link" href="#examples">See what changes <span aria-hidden="true">↓</span></a>
				</div>
				<p class="hero-note">By Kunal Mishra. Engineer, technical writer, devtool person.</p>
			</div>

			<div class="hero-visual">
				<div class="sheet-back" aria-hidden="true"></div>
				<div class="doc-sheet">
					<div class="sheet-top"><span class="file-icon" aria-hidden="true">≡</span><span>quickstart.md</span><span class="sheet-label">THE WAY IT SHOULD BE</span></div>
					<div class="sheet-content">
						<p class="doc-breadcrumb">YOUR PRODUCT / GETTING STARTED</p>
						<h2>From zero to<br />first successful request.</h2>
						<p>Everything you need. Nothing left to guess.</p>
						<ol class="doc-checklist">
							<li><span class="check" aria-hidden="true">✓</span><span>Install & authenticate</span></li>
							<li><span class="check" aria-hidden="true">✓</span><span>Run a complete example</span></li>
							<li><span class="check" aria-hidden="true">✓</span><span>Know what success looks like</span></li>
						</ol>
						<div class="code-sample"><span class="code-comment">// No “figure out the rest”</span><br /><span class="code-keyword">const</span> result = <span class="code-keyword">await</span> client.run();<br /><span class="code-comment">// Expected output included. Always.</span></div>
						<div class="doc-readers"><span><span aria-hidden="true">◉</span> Human-readable</span><span><span aria-hidden="true">⌘</span> Agent-ready</span></div>
					</div>
					<div class="sheet-bottom">ILLUSTRATIVE DOCS STRUCTURE <span aria-hidden="true">↗</span></div>
				</div>
				<p class="hand-note handwritten">Good docs don’t just explain.<br />They get you to “it works.” <span aria-hidden="true">↖</span></p>
			</div>
		</section>

		<aside class="experience-strip" aria-label="Experience">
			<span class="experience-mark" aria-hidden="true">✳</span>
			<p>Not my first rewrite. <strong>I’ve written docs for VC-backed AI devtool companies.</strong></p>
			<a href="#about">Meet your writer <span aria-hidden="true">↗</span></a>
		</aside>

		<section class="outcomes section-space" aria-labelledby="outcomes-title">
			<div class="section-heading"><p class="eyebrow">GOOD DOCS DO THREE JOBS</p><h2 id="outcomes-title">A feature nobody can use<br />is a feature you haven’t shipped.</h2></div>
			<div class="outcomes-grid">
				{#each outcomes as outcome}
					<article class="outcome-card"><div class="outcome-meta"><span>{outcome.number} / {outcome.detail}</span><span class="outcome-symbol" aria-hidden="true">{outcome.symbol}</span></div><h3>{outcome.title}</h3><p>{outcome.text}</p></article>
				{/each}
			</div>
		</section>

		<section id="examples" class="examples section-space" aria-labelledby="examples-title">
			<div class="section-heading split-heading"><div><p class="eyebrow">LESS GUESSWORK. MORE BUILDING.</p><h2 id="examples-title">Same product.<br />A better way in.</h2></div><p>Not more words. The right details,<br class="desktop-break" /> in the order your user needs them.</p></div>
			<div class="rewrite-example">
				<article class="before-example"><p class="example-label">BEFORE <span>THE HAND-WAVE</span></p><h3>“Just initialize the client.”</h3><p>Install the SDK, configure your API key, and use the client to create a task. See the API reference for more details.</p><div class="margin-note handwritten">Which package? Where’s the key?<br />What should I get back?</div></article>
				<article class="after-example"><p class="example-label">AFTER <span>THE PATH TO DONE</span></p><h3>Create your first task</h3><ol><li>Install the SDK. Check the supported runtime.</li><li>Create an API key. Set it as an environment variable.</li><li>Run a complete request with the required fields.</li><li>Compare the response to the expected output.</li></ol><p class="after-footnote"><span aria-hidden="true">↳</span> Include authentication errors, limits, and what to try next.</p></article>
			</div>
			<p class="example-disclaimer">Illustrative rewrite, not a client case study or a measured result.</p>
			<div class="portfolio-heading"><p class="eyebrow">DOCS I’VE BUILT</p><p>Selected work for AI devtool teams.</p></div>
			<div class="client-examples">
				{#each docsService.clientExamples as example}<a href={example.href} target="_blank" rel="noopener noreferrer" class="client-example"><div class="portfolio-image"><img src={example.image} width="1440" height="900" loading="lazy" alt={`${example.name} documentation`} /></div><div class="portfolio-caption"><span>{example.name}</span><span aria-hidden="true">↗</span></div></a>{/each}
			</div>
		</section>

		<section class="process section-space" aria-labelledby="process-title">
			<div class="section-heading"><p class="eyebrow">PRODUCT FIRST. WORDS SECOND.</p><h2 id="process-title">I don’t rewrite from a brief.<br />I start by using your product.</h2></div>
			<ol class="process-grid">{#each steps as step, i}<li><span class="step-number">0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>{/each}</ol>
		</section>

		<section id="pricing" class="pricing section-space" aria-labelledby="pricing-title">
			<div class="section-heading split-heading"><div><p class="eyebrow">A SMALL FIX OR A FRESH START</p><h2 id="pricing-title">Get the docs your<br />product deserves.</h2></div><p>Start with a review. Rewrite what’s needed.<br class="desktop-break" /> Keep it useful as you ship.</p></div>
			<div class="pricing-grid">{#each offers as offer}<article class="price-card" class:featured={offer.key === 'rewrite'}>{#if offer.key === 'rewrite'}<span class="offer-label">THE FULL REWRITE</span>{/if}<p class="offer-name">{offer.name}</p><h3>{docsService.prices[offer.key] || 'Pricing coming soon'}</h3>{#if !docsService.prices[offer.key]}<p class="price-pending">Rate awaiting confirmation</p>{/if}<p class="offer-intro">{offer.intro}</p><ul>{#each offer.items as item}<li><span aria-hidden="true">✓</span>{item}</li>{/each}</ul><a href={offer.key === 'review' ? '#review' : '/cal'} data-sveltekit-reload={offer.key !== 'review'} class="button" class:primary={offer.key === 'rewrite'}>{offer.cta}<span aria-hidden="true">↗</span></a></article>{/each}</div>
			<p class="pricing-note">Exact scope, price, and timeline agreed before any work begins.</p>
		</section>

		<section id="about" class="about section-space" aria-labelledby="about-title">
			<div class="writer-photo"><img src={me} alt="Kunal Mishra" width="180" height="180" loading="lazy" /><span class="handwritten">Your writer, not an account manager.</span></div>
			<div><p class="eyebrow">HI, I’M KUNAL.</p><h2 id="about-title">I write docs.<br />I also write the code.</h2><p>I’ve worked on engineering and technical marketing for devtool, infra, and AI startups. In my previous role, I wrote technical docs, built working demos, and got deep into the products behind them.</p><p>For a coding agent, your docs are the interface. For a human, they’re often the difference between “interesting” and “integrated.” I write for both.</p><a class="text-link" href="/">More about me & my work <span aria-hidden="true">↗</span></a></div>
		</section>

		<section class="faq section-space" aria-labelledby="faq-title"><div><p class="eyebrow">A FEW GOOD QUESTIONS</p><h2 id="faq-title">Before you ask.</h2></div><div class="faq-list">
			<details><summary>What makes docs “agent-ready”?<span aria-hidden="true">+</span></summary><p>Clear entry points, accessible content, complete feature coverage, explicit inputs and outputs, and examples that don’t rely on unstated context. The goal is to help an agent complete a real task, not just add an llms.txt file.</p></details>
			<details><summary>Will the docs still feel good to humans?<span aria-hidden="true">+</span></summary><p>Yes. Clear structure, working examples, and fewer missing steps help both. Human readers still need good explanations, useful navigation, and a sense of what to do next.</p></details>
			<details><summary>Do I need a completely new docs site?<span aria-hidden="true">+</span></summary><p>Not necessarily. A review helps identify whether you need a few targeted fixes, a new structure, or a full rewrite. We can agree on work within your existing docs stack.</p></details>
			<details><summary>Do you run evals on the docs?<span aria-hidden="true">+</span></summary><p>We can scope task-based checks around real product workflows: can a human or agent find the right page, follow the instructions, and get the expected result? The tasks and reporting are agreed up front. No blanket promise that every agent will always succeed.</p></details>
			<details><summary>How much does it cost, and how long does it take?<span aria-hidden="true">+</span></summary><p>Rates are awaiting confirmation on this preview. Scope depends on your product, the number of workflows, and the state of your current docs. You’ll get an agreed price and timeline before work begins.</p></details>
		</div></section>

		<section id="review" class="review section-space" aria-labelledby="review-title">
			<span id="audit" class="anchor-alias" aria-hidden="true"></span>
			<div class="review-copy"><p class="eyebrow">LET’S FIND THE MISSING STEPS.</p><h2 id="review-title">Your product works.<br />Let’s make sure<br /><em>your docs do, too.</em></h2><p>Tell me what you’re building and where the docs fall short. We’ll start there.</p><span class="handwritten review-signature">— Kunal</span></div>
			<div class="request-form">
				{#if form?.submitted}
					<div class="request-status" role="status" tabindex="-1">
						<h3>{form.delivered ? 'Your request is in.' : 'Your email draft is ready.'}</h3>
						{#if form.delivered}<p>I’ll review <strong>{form.docsUrl}</strong> and reply to <strong>{form.email}</strong>.</p>{:else}<p>Nothing has been sent yet. Open your email app to send your request for <strong>{form.docsUrl}</strong> to kunalm@duck.com.</p><a class="button primary" href={form.mailtoUrl}>Open email to send <span aria-hidden="true">↗</span></a>{/if}
					</div>
				{:else}
					<form method="POST" use:enhance={() => { submitting = true; return async ({ update }) => { try { await update(); } finally { submitting = false; } }; }}>
						<p class="request-kicker">REQUEST A MANUAL DOCS REVIEW</p>
						<label for="docs-url">Your docs URL</label><input id="docs-url" type="text" inputmode="url" name="docsUrl" placeholder="docs.yourproduct.com" value={form?.docsUrl ?? ''} required />
						<label for="request-email">Your email</label><input id="request-email" type="email" name="email" autocomplete="email" placeholder="you@yourproduct.com" value={form?.email ?? ''} required />
						{#if form?.error}<p class="request-error" role="alert">{form.error}</p>{/if}
						<button class="button primary" type="submit" disabled={submitting}>{submitting ? 'Preparing your request…' : 'Get my docs reviewed'}<span aria-hidden="true">↗</span></button>
					</form>
				{/if}
				<p class="form-note">If direct delivery isn’t available, you’ll get an email draft to send to Kunal. Nothing is sent from your email without you sending it.</p>
				<div class="request-alternatives"><a class="text-link" href="/cal" data-sveltekit-reload>Prefer a call? Let’s talk ↗</a><a class="text-link" href="mailto:kunalm@duck.com">Email Kunal ↗</a></div>
			</div>
		</section>
	</main>
	<div class="docs-signoff"><a href="/">Kunal Mishra</a><span>Better docs. Fewer dead ends.</span><a href="#docs-title">Back to top ↑</a></div>
</div>

<style>
	.docs-page { --ink: #292b24; --muted: #62665b; --line: #d9dacf; --paper: #fffef9; --orange: #b94525; --soft: #e9ebdf; max-width: 1160px; margin: 0 auto; color: var(--ink); }
	.docs-page :is(p, h1, h2, h3, ul, ol, li) { margin: 0; }
	.docs-page p { font-size: 16px; line-height: 1.7; }
	.docs-page a { color: inherit !important; font-weight: 500 !important; text-decoration: none; }
	.docs-page :is(a, button, input, summary):focus-visible { outline: 2px solid var(--orange); outline-offset: 5px; }
	.docs-page :is(a, button) { -webkit-tap-highlight-color: transparent; }
	.docs-page a:hover { color: var(--orange) !important; }
	.docs-page :is(section[id], main) { scroll-margin-top: 28px; }
	.skip-link { position: absolute; top: 10px; left: -10000px; padding: 10px 20px; background: var(--paper); z-index: 5; }
	.skip-link:focus { left: 20px; }
	.docs-header { display: flex; justify-content: space-between; align-items: center; padding: 31px 0 24px; border-bottom: 1px solid var(--line); }
	.docs-page .wordmark { font: 600 29px/1 'Fraunces', Georgia, serif; letter-spacing: -1.3px; }
	.wordmark-slash { color: #96998d; margin: 0 7px; font-weight: 300; }
	.wordmark-page { font-style: italic; font-weight: 400; }
	.wordmark-dot { color: var(--orange); }
	.docs-header nav { display: flex; gap: 34px; align-items: center; font-size: 13px; }
	.docs-header .nav-cta { border: 1px solid var(--line); padding: 9px 14px; border-radius: 4px; }
	.nav-cta span { margin-left: 14px; }
	.hero { display: grid; grid-template-columns: 1.2fr 1fr; gap: 54px; padding: 83px 0 78px; align-items: center; }
	.docs-page .eyebrow { font: 500 10px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: 1.6px; color: var(--orange); display: flex; gap: 9px; align-items: center; margin-bottom: 24px; }
	.tiny-square { width: 6px; height: 6px; background: var(--orange); display: inline-block; }
	.docs-page h1 { font: 450 clamp(48px, 5.1vw, 68px)/1.09 'Fraunces', Georgia, serif; letter-spacing: -3px; margin-bottom: 28px; }
	.accent-line { color: var(--orange); font-style: italic; position: relative; white-space: nowrap; }
	.accent-line::after { content: ''; position: absolute; bottom: -6px; left: 2px; width: 98%; height: 7px; border-top: 1.5px solid var(--orange); border-radius: 50%; transform: rotate(-1deg); opacity: .55; }
	.docs-page .hero-description { font-size: 19px; line-height: 1.6; margin-bottom: 17px; letter-spacing: -.35px; }
	.docs-page .hero-detail { max-width: 435px; font-size: 15px; color: var(--muted); }
	.hero-actions { display: flex; align-items: center; gap: 24px; margin-top: 30px; }
	.docs-page .button { display: inline-flex; align-items: center; justify-content: space-between; gap: 22px; min-height: 46px; border: 1px solid var(--line); border-radius: 4px; padding: 12px 18px; font: 500 13px/1.4 Inter, sans-serif; cursor: pointer; transition: background .15s, transform .15s; }
	.docs-page .button:hover { background: var(--soft); transform: translateY(-1px); }
	.docs-page .button.primary { background: var(--orange); color: #fffef9 !important; border-color: var(--orange); }
	.docs-page .button.primary:hover { background: #99391f; }
	.docs-page .text-link { font-size: 12px; border-bottom: 1px solid var(--line); padding: 5px 0; }
	.text-link span { margin-left: 8px; }
	.docs-page .hero-note { font-size: 10px; color: var(--muted); margin-top: 17px; }
	.hero-visual { position: relative; padding: 10px 10px 56px; }
	.sheet-back { position: absolute; inset: 16px 7px 58px 15px; transform: rotate(3deg); background: #e7e9dd; border: 1px solid #cdd0c1; border-radius: 3px; }
	.doc-sheet { position: relative; transform: rotate(-2deg); background: var(--paper); border: 1px solid #d4d6c9; border-radius: 3px; box-shadow: 0 8px 25px #30372a0b; }
	.sheet-top { display: flex; align-items: center; gap: 8px; padding: 13px 18px; border-bottom: 1px solid var(--line); font: 10px/1.4 ui-monospace, monospace; color: var(--muted); }
	.file-icon { font-size: 20px; line-height: .7; }
	.sheet-label { margin-left: auto; font-size: 7px; letter-spacing: .6px; }
	.sheet-content { padding: 28px 27px 20px; }
	.docs-page .doc-breadcrumb { font: 8px/1.5 ui-monospace, monospace; color: #75796a; letter-spacing: .7px; margin-bottom: 15px; }
	.docs-page .sheet-content h2 { font: 450 30px/1.15 'Fraunces', Georgia, serif; letter-spacing: -1px; margin-bottom: 12px; }
	.docs-page .sheet-content > p:not(.doc-breadcrumb) { font-size: 11px; color: var(--muted); }
	.doc-checklist { list-style: none; padding: 21px 0 20px; display: grid; gap: 11px; }
	.doc-checklist li { display: flex; align-items: center; gap: 10px; font-size: 11px; }
	.check { display: grid; place-items: center; border: 1px solid #c4cdb9; border-radius: 50%; width: 16px; height: 16px; color: #536b43; font-size: 10px; }
	.code-sample { padding: 15px 13px; background: #eff0e9; border-left: 2px solid #9aa58a; font: 9px/2 ui-monospace, monospace; white-space: nowrap; }
	.code-comment { color: #707965; }
	.code-keyword { color: #9c5039; }
	.doc-readers { display: flex; gap: 23px; margin-top: 21px; font: 9px/1.5 ui-monospace, monospace; color: #59624e; }
	.doc-readers span span { margin-right: 4px; }
	.sheet-bottom { border-top: 1px dashed var(--line); padding: 10px 17px; font: 7px/1.5 ui-monospace, monospace; letter-spacing: 1px; color: var(--muted); display: flex; justify-content: space-between; }
	.docs-page .hand-note { color: #687253; font-size: 14px; line-height: 1.5; position: absolute; bottom: -3px; right: 18px; transform: rotate(-5deg); }
	.hand-note span { position: absolute; top: -22px; left: -35px; font-size: 37px; transform: rotate(-8deg); }
	.experience-strip { border-block: 1px solid var(--line); display: flex; align-items: center; gap: 18px; padding: 24px 0; }
	.experience-mark { color: var(--orange); font-size: 32px; line-height: 1; }
	.docs-page .experience-strip p { font-size: 13px; color: var(--muted); }
	.experience-strip strong { color: var(--ink); font-weight: 500; }
	.experience-strip a { margin-left: auto; white-space: nowrap; font-size: 11px; }
	.experience-strip a span { margin-left: 12px; }
	.section-space { padding: 82px 0; }
	.docs-page .section-heading .eyebrow, .docs-page .about .eyebrow, .docs-page .faq .eyebrow, .docs-page .review .eyebrow { margin-bottom: 16px; }
	.docs-page h2 { font: 450 42px/1.15 'Fraunces', Georgia, serif; letter-spacing: -1.6px; }
	.outcomes-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; margin-top: 39px; }
	.outcome-card { border-top: 1px solid var(--line); padding-top: 17px; }
	.outcome-meta { display: flex; justify-content: space-between; align-items: center; font: 9px/1.5 ui-monospace, monospace; color: var(--muted); }
	.outcome-symbol { font: 25px/1 'Fraunces', Georgia, serif; color: var(--orange); }
	.docs-page .outcome-card h3 { font: 450 29px/1.25 'Fraunces', Georgia, serif; letter-spacing: -.8px; margin: 26px 0 11px; }
	.docs-page .outcome-card p { color: var(--muted); font-size: 13px; line-height: 1.8; }
	.examples { border-block: 1px solid var(--line); }
	.split-heading { display: flex; justify-content: space-between; align-items: flex-end; gap: 30px; }
	.docs-page .split-heading > p { color: var(--muted); font-size: 13px; line-height: 1.8; }
	.rewrite-example { display: grid; grid-template-columns: 1fr 1fr; margin-top: 37px; border: 1px solid var(--line); border-radius: 5px; overflow: hidden; }
	.rewrite-example article { padding: 30px; }
	.before-example { background: #eeeee7; }
	.after-example { background: var(--paper); border-left: 1px solid var(--line); }
	.docs-page .example-label { display: flex; gap: 15px; align-items: center; font: 10px/1.4 ui-monospace, monospace; letter-spacing: .6px; color: var(--orange); }
	.example-label span { color: var(--muted); font-size: 8px; }
	.docs-page .rewrite-example h3 { font: 450 26px/1.3 'Fraunces', Georgia, serif; letter-spacing: -.7px; margin: 27px 0 16px; }
	.docs-page .before-example > p:not(.example-label) { color: var(--muted); font-size: 14px; max-width: 370px; }
	.margin-note { font-size: 16px; line-height: 1.7; color: #8c654f; transform: rotate(-3deg); padding: 32px 0 10px 14px; }
	.after-example ol { padding-left: 18px; display: grid; gap: 11px; font-size: 12px; line-height: 1.7; }
	.after-example li::marker { color: var(--orange); font-family: ui-monospace, monospace; }
	.docs-page .after-footnote { margin-top: 23px; padding-top: 14px; border-top: 1px solid var(--line); font-size: 10px; color: #647055; }
	.docs-page .example-disclaimer { font-size: 10px; color: var(--muted); margin-top: 11px; }
	.portfolio-heading { margin-top: 45px; padding-top: 28px; border-top: 1px dashed var(--line); display: flex; justify-content: space-between; align-items: center; gap: 20px; }
	.docs-page .portfolio-heading .eyebrow { margin: 0; }
	.docs-page .portfolio-heading > p:not(.eyebrow) { color: var(--muted); font-size: 11px; }
	.client-examples { margin-top: 22px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
	.client-example { display: block; border: 1px solid var(--line); border-radius: 4px; overflow: hidden; background: var(--paper); }
	.portfolio-caption { display: flex; justify-content: space-between; align-items: center; padding: 14px 16px; }
	.portfolio-caption > span:first-child { font: 450 19px/1.3 'Fraunces', Georgia, serif; }
	.portfolio-caption > span:last-child { color: var(--orange); font-size: 14px; }
	.portfolio-image { aspect-ratio: 1.6; overflow: hidden; border-bottom: 1px solid var(--line); }
	.client-example img { width: 100%; height: auto; }
	.process-grid { display: grid; grid-template-columns: repeat(3, 1fr); list-style: none; padding: 0; gap: 44px; margin-top: 36px !important; }
	.step-number { font: italic 30px/1 'Fraunces', Georgia, serif; color: var(--orange); display: inline-block; margin-bottom: 20px; }
	.docs-page .process-grid h3 { font: 450 23px/1.25 'Fraunces', Georgia, serif; letter-spacing: -.5px; margin-bottom: 10px; }
	.docs-page .process-grid p { font-size: 13px; color: var(--muted); }
	.pricing { border-block: 1px solid var(--line); }
	.pricing-grid { margin-top: 43px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
	.price-card { position: relative; border: 1px solid var(--line); border-radius: 4px; padding: 27px 22px 22px; display: flex; flex-direction: column; }
	.price-card.featured { border-color: var(--orange); background: var(--paper); }
	.offer-label { position: absolute; top: -10px; left: 22px; background: var(--orange); color: #fffef9; padding: 4px 8px; font: 8px/1.4 ui-monospace, monospace; letter-spacing: 1px; }
	.docs-page .offer-name { font: 500 11px/1.5 ui-monospace, monospace; margin-bottom: 24px; }
	.docs-page .price-card h3 { font: 450 25px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.7px; }
	.docs-page .price-pending { color: var(--orange); font: 9px/1.5 ui-monospace, monospace; margin-top: 8px; }
	.docs-page .offer-intro { color: var(--muted); font-size: 12px; margin-top: 24px; }
	.price-card ul { list-style: none; padding: 0; display: grid; gap: 12px; margin: 23px 0 31px; font-size: 11px; }
	.price-card li { display: flex; gap: 9px; align-items: flex-start; }
	.price-card li span { color: #687953; }
	.price-card .button { font-size: 11px; width: 100%; margin-top: auto; }
	.docs-page .pricing-note { text-align: center; margin-top: 22px; font-size: 10px; color: var(--muted); }
	.about { display: grid; grid-template-columns: 1fr 1.8fr; gap: 80px; max-width: 890px; margin: auto; align-items: center; }
	.writer-photo { transform: rotate(-4deg); padding: 10px 10px 18px; background: #fffef9; border: 1px solid #dbdccc; box-shadow: 0 5px 14px #2e34260a; }
	.writer-photo img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; filter: saturate(.7); }
	.writer-photo span { display: block; text-align: center; color: #546243; font-size: 11px; margin-top: 13px; }
	.about h2 { margin-bottom: 22px; }
	.docs-page .about p:not(.eyebrow) { color: var(--muted); font-size: 13px; margin-bottom: 15px; }
	.faq { border-top: 1px solid var(--line); display: grid; grid-template-columns: 1fr 1.6fr; gap: 60px; }
	.faq-list details { border-bottom: 1px solid var(--line); }
	.faq-list details:first-child { border-top: 1px solid var(--line); }
	.faq-list summary { display: flex; gap: 15px; justify-content: space-between; align-items: center; list-style: none; padding: 20px 0; font-size: 13px; font-weight: 500; cursor: pointer; }
	.faq-list summary::-webkit-details-marker { display: none; }
	.faq-list summary span { color: var(--orange); font: 20px/1 ui-monospace, monospace; flex-shrink: 0; }
	.faq-list details[open] summary span { transform: rotate(45deg); }
	.docs-page .faq-list p { font-size: 12px; color: var(--muted); padding: 0 24px 20px 0; }
	.review { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 80px; border-top: 1px solid var(--line); }
	.anchor-alias { position: absolute; top: 0; }
	.review h2 { font-size: 47px; line-height: 1.15; }
	.review h2 em { color: var(--orange); }
	.docs-page .review-copy > p:not(.eyebrow) { font-size: 14px; color: var(--muted); max-width: 350px; margin-top: 23px; }
	.review-signature { display: block; color: var(--orange); font-size: 21px; transform: rotate(-5deg); margin-top: 24px; }
	.request-form { background: var(--paper); border: 1px solid var(--line); border-radius: 5px; padding: 28px; align-self: start; }
	.request-form label { display: block; font-size: 11px; font-weight: 500; margin-bottom: 8px; }
	.request-form input { width: 100%; background: transparent; color: var(--ink); border: 1px solid var(--line); border-radius: 3px; font: 11px/1.6 Inter, sans-serif; padding: 11px; margin: 0 0 19px; box-shadow: none; }
	.request-form input::placeholder { color: #7d8173; }
	.request-form .button { width: 100%; font-size: 12px; }
	.request-form .button:disabled { background: #777d6e; border-color: #777d6e; cursor: not-allowed; transform: none; }
	.docs-page .form-note { font-size: 9px; line-height: 1.7; color: var(--muted); margin-top: 12px; }
	.docs-page .request-kicker { font: 9px/1.5 ui-monospace, monospace; letter-spacing: 1px; color: var(--orange); margin-bottom: 24px; }
	.docs-page .request-error { font-size: 12px; color: var(--orange); margin-bottom: 15px; }
	.docs-page .request-status h3 { font: 450 28px/1.2 'Fraunces', Georgia, serif; margin-bottom: 18px; }
	.docs-page .request-status p { font-size: 13px; margin-bottom: 20px; overflow-wrap: anywhere; }
	.request-alternatives { display: flex; justify-content: space-between; gap: 15px; margin-top: 20px; }
	.request-alternatives .text-link { font-size: 10px; }
	.docs-signoff { border-top: 1px solid var(--line); padding: 25px 0 0; display: flex; justify-content: space-between; font-size: 10px; color: var(--muted); }
	.docs-signoff a:first-child { font-family: 'Fraunces', Georgia, serif; color: var(--ink) !important; font-size: 15px; }
	:global(html.dark) .docs-page { --ink: #f0f0e6; --muted: #b3b8a7; --line: #434c3b; --paper: #202b24; --orange: #f49a72; --soft: #303c30; }
	:global(html.dark) .docs-page .sheet-back { background: #344232; border-color: #53634c; }
	:global(html.dark) .docs-page .doc-sheet { border-color: #53634c; }
	:global(html.dark) .docs-page .code-sample, :global(html.dark) .docs-page .before-example { background: #28332a; }
	:global(html.dark) .docs-page :is(.doc-breadcrumb, .code-comment, .doc-readers, .after-footnote, .hand-note, .margin-note, .code-keyword) { color: #b8c4a3; }
	:global(html.dark) .docs-page .button.primary { color: #251e16 !important; }
	:global(html.dark) .docs-page .button.primary:not(:disabled):hover { background: #f7ad8c; }
	@media (max-width: 1000px) {
		.hero { gap: 24px; grid-template-columns: 1.15fr 1fr; padding-block: 64px; }
		.docs-page h1 { font-size: 52px; letter-spacing: -2.4px; }
		.hero-actions { gap: 15px; }
		.hero-actions .button { font-size: 11px; padding: 12px; gap: 13px; }
		.hero-actions .text-link { font-size: 10px; }
		.sheet-content { padding: 24px 19px 20px; }
		.docs-page .sheet-content h2 { font-size: 26px; }
		.code-sample { font-size: 8px; padding: 13px 9px; }
		.about { gap: 50px; padding-inline: 25px; }
		.review { gap: 36px; }
		.docs-page .review h2 { font-size: 42px; }
	}
	@media (max-width: 760px) {
		.docs-header { padding: 24px 0; }
		.docs-page .wordmark { font-size: 26px; }
		.docs-header nav { gap: 19px; font-size: 11px; }
		.docs-header .nav-cta { padding: 8px 10px; }
		.nav-cta span { margin-left: 5px; }
		.hero { grid-template-columns: 1fr; padding: 49px 0 38px; gap: 35px; }
		.hero-copy { max-width: 560px; }
		.docs-page h1 { font-size: clamp(41px, 8.2vw, 60px); letter-spacing: -2px; }
		.docs-page .eyebrow { font-size: 9px; letter-spacing: 1.2px; margin-bottom: 20px; }
		.docs-page .hero-description { font-size: 18px; }
		.docs-page .hero-detail { font-size: 14px; }
		.hero-actions .button { font-size: 12px; padding: 13px 15px; }
		.hero-actions .text-link { font-size: 11px; }
		.hero-visual { width: min(440px, 95%); margin: 0 auto; padding-bottom: 62px; }
		.sheet-content { padding: 28px; }
		.docs-page .sheet-content h2 { font-size: 29px; }
		.code-sample { font-size: 9px; }
		.experience-strip { flex-wrap: wrap; gap: 10px 13px; padding: 21px 0; }
		.experience-strip p { flex: 1; }
		.experience-strip strong { display: block; }
		.experience-strip a { margin-left: 39px; }
		.docs-page .experience-strip p { font-size: 12px; }
		.section-space { padding: 53px 0; }
		.docs-page h2 { font-size: 35px; letter-spacing: -1.25px; }
		.outcomes-grid { grid-template-columns: 1fr; gap: 27px; margin-top: 30px; }
		.docs-page .outcome-card h3 { margin: 15px 0 9px; }
		.outcome-card p { max-width: 500px; }
		.split-heading { display: block; }
		.docs-page .split-heading > p { margin-top: 20px; }
		.rewrite-example { grid-template-columns: 1fr; margin-top: 29px; }
		.rewrite-example article { padding: 25px; }
		.after-example { border-left: none; border-top: 1px solid var(--line); }
		.portfolio-heading { display: block; }
		.docs-page .portfolio-heading > p:not(.eyebrow) { margin-top: 8px; }
		.client-examples { grid-template-columns: 1fr; gap: 18px; }
		.process-grid { grid-template-columns: 1fr; gap: 28px; }
		.process-grid li { padding-left: 48px; position: relative; }
		.step-number { position: absolute; top: 0; left: 0; font-size: 25px; }
		.pricing-grid { grid-template-columns: 1fr; gap: 27px; margin-top: 32px; }
		.price-card { padding: 26px; }
		.price-card .button { margin-top: 0; }
		.price-card ul { margin-bottom: 25px; }
		.about { grid-template-columns: 1fr; gap: 34px; padding-inline: 0; }
		.writer-photo { max-width: 190px; margin: 0 auto; }
		.faq { grid-template-columns: 1fr; gap: 27px; }
		.faq-list summary { font-size: 12px; }
		.review { grid-template-columns: 1fr; gap: 38px; }
		.docs-page .review h2 { font-size: 40px; }
		.request-form { padding: 23px; }
		.docs-signoff { flex-wrap: wrap; gap: 17px; padding-top: 22px; }
		.docs-signoff > span { display: none; }
	}
	@media (prefers-reduced-motion: reduce) { .docs-page .button { transition: none; } }
	@media (max-width: 380px) {
		.docs-header .nav-cta { display: none; }
		.hero-actions { gap: 12px; }
		.hero-actions .button { font-size: 11px; padding-inline: 12px; }
		.hero-actions .text-link { font-size: 10px; }
	}
</style>
