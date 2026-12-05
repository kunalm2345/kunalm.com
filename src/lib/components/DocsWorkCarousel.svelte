<script lang="ts">
	import { onMount } from 'svelte';
	import ClientLogo from './ClientLogo.svelte';
	import { docsService } from '$lib/docs-service';
	const clients = docsService.clientExamples;
	let active = $state(0);
	let playing = $state(true);
	let hovering = $state(false);
	let focused = $state(false);
	let playbackFocused = $state(false);
	let playbackHovered = $state(false);
	let explicitResume = $state(false);
	let inView = $state(false);
	let reducedMotion = $state(false);
	let carousel: HTMLElement;
	const client = $derived(clients[active]);
	// Explicit Play overrides a pause on that control, not on the slide content.
	const rotating = $derived(playing && inView && !reducedMotion
		&& (!hovering || (explicitResume && playbackHovered))
		&& (!focused || (explicitResume && playbackFocused)));
	function move(delta: number) { active = (active + delta + clients.length) % clients.length; }
	function togglePlayback() { playing = !playing; explicitResume = playing; }
	onMount(() => {
		const media = window.matchMedia('(prefers-reduced-motion: reduce)');
		reducedMotion = media.matches;
		playing = !media.matches;
		const onMotionChange = () => { reducedMotion = media.matches; if (media.matches) playing = false; };
		media.addEventListener('change', onMotionChange);
		const observer = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }, { threshold: 0.25 });
		observer.observe(carousel);
		return () => { observer.disconnect(); media.removeEventListener('change', onMotionChange); };
	});
	$effect(() => {
		if (!rotating) return;
		const timer = window.setInterval(() => { if (!document.hidden) move(1); }, 6500);
		return () => window.clearInterval(timer);
	});
</script>

<section class="carousel" aria-label="Documentation work examples" aria-roledescription="carousel" bind:this={carousel} onmouseenter={() => hovering = true} onmouseleave={() => hovering = false} onfocusin={() => focused = true} onfocusout={(event) => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focused = false; }}>
	<div class="work-stage">
	<button type="button" class="side-arrow previous" aria-label="Previous work example" onclick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6M8 12h12"></path></svg></button>
	<div class="work-card" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
		<a class="work-picture" href={client.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${client.name} documentation (opens in a new tab)`}><img src={client.image} width="1440" height="900" alt={`${client.name} documentation website`} loading="lazy" /></a>
		<div class="work-details" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${clients.length}: ${client.name}`}>
			<ClientLogo {client} />
			{#if client.brand !== 'skyvern'}<h3>{client.name}</h3>{/if}
			{#if client.ycBatch && client.ycUrl}<a class="yc-badge" href={client.ycUrl} target="_blank" rel="noopener noreferrer" aria-label={`${client.name}, Y Combinator ${client.ycBatch} (opens in a new tab)`}><span class="yc-mark" aria-hidden="true">Y</span><span>{client.ycBatch}</span></a>{/if}
			<p class="work-scope">{client.scope}</p>
			<a class="visit" href={client.href} target="_blank" rel="noopener noreferrer">Explore the docs <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"></path></svg></a>
		</div>
	</div>
	<button type="button" class="side-arrow next" aria-label="Next work example" onclick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6M16 12H4"></path></svg></button>
	</div>
	<div class="carousel-controls">
		<span aria-hidden="true"></span>
		<div class="slide-dots" aria-label="Choose a work example">{#each clients as item, i}<button type="button" class:current={active === i} aria-label={`Show ${item.name} documentation`} aria-current={active === i ? 'true' : undefined} onclick={() => active = i}><span></span></button>{/each}</div>
		{#if !reducedMotion}
			<button type="button" class="round-button playback"
				aria-label={playing ? 'Pause automatic slides' : 'Play automatic slides'} aria-pressed={!playing}
				onfocus={() => playbackFocused = true} onblur={() => { playbackFocused = false; explicitResume = false; }}
				onmouseenter={() => playbackHovered = true} onmouseleave={() => playbackHovered = false}
				onclick={togglePlayback}>
				{#if playing}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"></path></svg>{:else}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 9 6-9 6Z"></path></svg>{/if}
			</button>
		{/if}
	</div>
</section>

<style>
	.carousel { text-align: left; }
	.work-stage { position: relative; padding-inline: 42px; }
	.work-card { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(240px, 1fr); overflow: hidden; border: 1px solid var(--border-color); border-radius: 12px; background: var(--bg-card); box-shadow: 0 8px 24px #00000004; }
	.side-arrow { position: absolute; top: 50%; transform: translateY(-50%); display: grid; place-items: center; width: 56px; height: 68px; border: 1px solid var(--border-color); border-radius: 50%; color: var(--text-secondary); background: var(--bg-card); cursor: pointer; }
	.side-arrow.previous { left: 0; }
	.side-arrow.next { right: 0; }
	.side-arrow:hover { color: var(--accent-color); border-color: var(--text-secondary); }
	.side-arrow svg { width: 28px; height: 28px; stroke: currentColor; stroke-width: 1.2; stroke-linecap: round; stroke-linejoin: round; fill: none; }
	.work-picture { position: relative; display: flex; align-items: center; padding: 28px; background: #eaece6; border-right: 1px solid var(--border-color); overflow: hidden; }
	.work-picture::after { content: ''; position: absolute; inset: 0; box-shadow: inset 0 4px 18px #00000015, inset 0 0 0 1px #00000008; pointer-events: none; }
	.work-picture img { display: block; width: 100%; height: auto; aspect-ratio: 8/5; border-radius: 5px; object-fit: cover; object-position: top; box-shadow: 0 8px 25px #00000012; }
	.work-details { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 35px; }
	h3 { margin: 26px 0 13px; font: 500 32px/1.1 'Fraunces', Georgia, serif; letter-spacing: -1px; }
	a { color: inherit !important; text-decoration: none; font-weight: 500 !important; }
	a:focus-visible, button:focus-visible { outline: 2px solid var(--accent-color); outline-offset: 4px; }
	.yc-badge { display: inline-flex; align-items: center; gap: 7px; font: 11px 'Inter', sans-serif; color: var(--text-secondary) !important; }
	.yc-mark { display: grid; place-items: center; width: 17px; height: 17px; border-radius: 2px; color: #fff; background: #f26522; font: 13px Arial, sans-serif; }
	.work-details :global(.client-logo.skyvern) { margin-bottom: 24px; }
	.work-scope { margin: 25px 0 0; font: 11px/1.8 'Inter', sans-serif; color: var(--text-secondary); max-width: 225px; }
	.visit { display: inline-flex; align-items: center; gap: 9px; font-size: 12px; margin-top: 15px; }
	.visit:hover { text-decoration: underline; text-underline-offset: 4px; }
	.visit svg { width: 15px; height: 15px; stroke: currentColor; stroke-width: 1.3; fill: none; }
	.carousel-controls { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; margin: 22px 42px 0; }
	.round-button { display: grid; place-items: center; width: 39px; height: 39px; border: 1px solid var(--border-color); border-radius: 50%; color: var(--text-primary); cursor: pointer; background: transparent; }
	.round-button:hover { background: var(--bg-card); border-color: var(--text-secondary); }
	.round-button svg { width: 17px; height: 17px; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; fill: none; }
	.slide-dots { display: flex; align-items: center; gap: 1px; }
	.slide-dots button { display: grid; place-items: center; min-width: 24px; height: 36px; cursor: pointer; padding: 0 5px; border-radius: 8px; }
	.slide-dots span { width: 5px; height: 5px; border-radius: 5px; background: #b9beb4; transition: width .2s, background .2s; }
	.slide-dots .current span { width: 23px; background: var(--accent-color); }
	.playback { justify-self: end; width: 34px; height: 34px; border-color: transparent; }
	.playback svg { width: 15px; height: 15px; }
	:global(html.dark) .work-picture { background: #182435; }
	:global(html.dark) .slide-dots span { background: #64748b; }
	:global(html.dark) .slide-dots .current span { background: var(--accent-color); }
	@media (max-width: 650px) {
		.work-stage { padding-inline: 28px; }
		.side-arrow { width: 42px; height: 56px; }
		.side-arrow svg { width: 18px; height: 18px; }
		.side-arrow.previous svg { transform: translateX(-3px); }
		.side-arrow.next svg { transform: translateX(3px); }
		.work-card { grid-template-columns: 1fr; }
		.work-picture { padding: 21px; border-right: none; border-bottom: 1px solid var(--border-color); }
		.work-details { align-items: center; text-align: center; min-height: 250px; padding: 25px 18px; }
		h3 { margin: 16px 0 10px; font-size: 28px; }
		.visit { margin-top: 15px; }
		.work-scope { margin-top: 20px; font-size: 10px; }
		.carousel-controls { margin: 15px 28px 0; }
		.round-button { width: 34px; height: 34px; }
		.slide-dots button { min-width: 20px; padding: 0 3px; }
	}
	@media (prefers-reduced-motion: reduce) { .slide-dots span { transition: none; } }
</style>
