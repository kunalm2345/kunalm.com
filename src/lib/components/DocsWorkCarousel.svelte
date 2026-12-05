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
	<div class="work-card" aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
		<a class="work-picture" href={client.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${client.name} documentation (opens in a new tab)`}><img src={client.image} width="1440" height="900" alt={`${client.name} documentation website`} loading="lazy" /></a>
		<div class="work-details" role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${clients.length}: ${client.name}`}>
			<ClientLogo {client} />
			<h3>{client.name}</h3>
			{#if client.ycBatch && client.ycUrl}<a class="yc-badge" href={client.ycUrl} target="_blank" rel="noopener noreferrer" aria-label={`${client.name}, Y Combinator ${client.ycBatch} (opens in a new tab)`}><span class="yc-mark" aria-hidden="true">Y</span><span>{client.ycBatch}</span></a>{/if}
			<a class="visit" href={client.href} target="_blank" rel="noopener noreferrer">Explore the docs <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M5 5h10v10"></path></svg></a>
		</div>
	</div>
	<div class="carousel-controls">
		<div class="arrows"><button type="button" class="round-button" aria-label="Previous work example" onclick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6M8 12h12"></path></svg></button><button type="button" class="round-button" aria-label="Next work example" onclick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 6 6 6-6 6M16 12H4"></path></svg></button></div>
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
	.work-card { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(240px, 1fr); overflow: hidden; border: 1px solid var(--border-color); border-radius: 12px; background: var(--bg-card); box-shadow: 0 8px 24px #00000004; }
	.work-picture { position: relative; display: flex; align-items: center; padding: 28px; background: #eaece6; border-right: 1px solid var(--border-color); overflow: hidden; }
	.work-picture::after { content: ''; position: absolute; inset: 0; box-shadow: inset 0 4px 18px #00000015, inset 0 0 0 1px #00000008; pointer-events: none; }
	.work-picture img { display: block; width: 100%; height: auto; aspect-ratio: 8/5; border-radius: 5px; object-fit: cover; object-position: top; box-shadow: 0 8px 25px #00000012; transition: transform .3s; }
	.work-picture:hover img { transform: translateY(-3px); }
	.work-details { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 35px; }
	h3 { margin: 26px 0 13px; font: 500 32px/1.1 'Fraunces', Georgia, serif; letter-spacing: -1px; }
	a { color: inherit !important; text-decoration: none; font-weight: 500 !important; }
	a:focus-visible, button:focus-visible { outline: 2px solid var(--accent-color); outline-offset: 4px; }
	.yc-badge { display: inline-flex; align-items: center; gap: 7px; font: 11px 'Inter', sans-serif; color: var(--text-secondary) !important; }
	.yc-mark { display: grid; place-items: center; width: 17px; height: 17px; border-radius: 2px; color: #fff; background: #f26522; font: 13px Arial, sans-serif; }
	.visit { display: inline-flex; align-items: center; gap: 9px; font-size: 12px; margin-top: 35px; }
	.visit:hover { text-decoration: underline; text-underline-offset: 4px; }
	.visit svg { width: 15px; height: 15px; stroke: currentColor; stroke-width: 1.3; fill: none; }
	.carousel-controls { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; margin-top: 22px; }
	.arrows { display: flex; gap: 8px; }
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
		.work-card { grid-template-columns: 1fr; }
		.work-picture { padding: 21px; border-right: none; border-bottom: 1px solid var(--border-color); }
		.work-details { align-items: center; text-align: center; min-height: 223px; padding: 25px; }
		h3 { margin: 16px 0 10px; font-size: 28px; }
		.visit { margin-top: 22px; }
		.carousel-controls { margin-top: 15px; }
		.round-button { width: 34px; height: 34px; }
		.arrows { gap: 5px; }
		.slide-dots button { min-width: 20px; padding: 0 3px; }
	}
	@media (prefers-reduced-motion: reduce) { .work-picture img, .slide-dots span { transition: none; } }
</style>
