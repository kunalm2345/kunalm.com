<script lang="ts">
	import Wave from './Wave.svelte';
	import { tick } from 'svelte';
	import { tagColors, type Tag } from '$lib/tags';
	
	export type { Tag };
	export type CardType = 'project' | 'work' | 'cta';

	interface Props {
		title?: string;
		content?: string;
		date?: string;
		href?: string;
		linkText?: string;
		image?: string | null;
		imageClass?: string;
		screenshot?: string;
		size?: '1x1' | '1x2';
		tags?: Tag[];
		type?: CardType;
		variant?: 'default' | 'cta';
		featured?: boolean;
	}

	let { title, content, date, href, linkText = 'READ MORE', image, imageClass = 'top-0 right-0 -translate-y-1/2 translate-x-1/4 w-20 h-20', screenshot, size = '1x1', tags = [], type = 'project', variant = 'default', featured = false }: Props = $props();

	// 1x1 = text only, 2:1 aspect ratio (twice as wide as tall)
	// 1x2 = text + image, square aspect ratio
	const is1x2 = size === '1x2';
	const isCta = variant === 'cta';
	
	// Check if link is external
	const isExternal = href && (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:'));

	// Overflow detection and expansion
	let textSection: HTMLElement;
	let wrapperEl: HTMLElement;
	let isOverflowing = $state(false);
	let isExpanded = $state(false);
	let isAnimating = $state(false);
	
	function measureOverflow() {
		if (textSection) {
			isOverflowing = textSection.scrollHeight > textSection.clientHeight;
		}
	}

	$effect(() => {
		if (textSection && !isExpanded) {
			measureOverflow();
		}
	});

	const ROW_EXTRA_PX = 20;
	const TRANSITION_DURATION = 450;
	const EASING = 'cubic-bezier(0.4, 0, 0.2, 1)';

	async function handleTextClick() {
		if (isCta || isAnimating) return;
		if (!(isOverflowing || isExpanded)) return;

		isAnimating = true;
		const wrapper = wrapperEl;

		if (!isExpanded) {
			// --- EXPANDING ---
			// 1. Capture collapsed height
			const startHeight = wrapper.offsetHeight;
			wrapper.style.height = `${startHeight}px`;

			// 2. Apply expanded state
			isExpanded = true;
			await tick();

			// 3. Measure natural expanded height
			wrapper.style.height = 'auto';
			const endHeight = wrapper.offsetHeight;
			wrapper.style.height = `${startHeight}px`;

			// 4. Force reflow then animate
			wrapper.offsetHeight; // force reflow
			wrapper.style.transition = `height ${TRANSITION_DURATION}ms ${EASING}`;
			wrapper.style.height = `${endHeight}px`;

			const onEnd = () => {
				wrapper.removeEventListener('transitionend', onEnd);
				wrapper.style.height = 'auto';
				wrapper.style.transition = '';
				isAnimating = false;
			};
			wrapper.addEventListener('transitionend', onEnd, { once: true });

			// Safety fallback in case transitionend doesn't fire
			setTimeout(() => {
				if (isAnimating) {
					onEnd();
				}
			}, TRANSITION_DURATION + 50);

		} else {
			// --- COLLAPSING ---
			// 1. Capture expanded height
			const startHeight = wrapper.offsetHeight;
			wrapper.style.height = `${startHeight}px`;

			// 2. Calculate collapsed target height (matches the .card-wrapper::before spacer)
			const targetHeight = is1x2 ? wrapper.offsetWidth + 2 * ROW_EXTRA_PX : wrapper.offsetWidth / 2 + ROW_EXTRA_PX;

			// 3. Apply collapsed state
			isExpanded = false;
			await tick();

			// 4. Force reflow then animate
			wrapper.offsetHeight; // force reflow
			wrapper.style.transition = `height ${TRANSITION_DURATION}ms ${EASING}`;
			wrapper.style.height = `${targetHeight}px`;

			const onEnd = () => {
				wrapper.removeEventListener('transitionend', onEnd);
				wrapper.style.height = '';
				wrapper.style.transition = '';
				isAnimating = false;
				// Re-measure once the collapsed layout settles so the
				// READ MORE pill comes back after collapsing
				measureOverflow();
			};
			wrapper.addEventListener('transitionend', onEnd, { once: true });

			setTimeout(() => {
				if (isAnimating) {
					onEnd();
				}
			}, TRANSITION_DURATION + 50);
		}
	}

	const barColors = tags.length > 0 ? tags.map((t) => tagColors[t]) : ['#0091ad'];

	// Seeded by the title so each stack keeps the same fan on every load and server/client markup agree
	function seededRandom(seed: string) {
		let h = 2166136261;
		for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
		return () => {
			h = Math.imul(h ^ (h >>> 15), 2246822507);
			h = Math.imul(h ^ (h >>> 13), 3266489909);
			h ^= h >>> 16;
			return (h >>> 0) / 4294967296;
		};
	}

	// The two back cards lean in opposite directions (which one goes which way is random), bounded so no stack looks off:
	// card 2 at 0.6–1.2°, card 3 at 1.2–2°
	const random = seededRandom(title ?? linkText);
	const dir2 = random() < 0.5 ? -1 : 1;
	const dir3 = -dir2;
	const tilt2 = dir2 * (0.6 + random() * 0.6);
	const tilt3 = dir3 * (1.2 + random() * 0.8);
</script>

<div class="block group" class:card-1x1={!is1x2} class:card-1x2={is1x2} class:card-cta={isCta} class:card-expanded={isExpanded} class:card-fit={!content && !is1x2} style:--dir-2={dir2} style:--dir-3={dir3} style:--tilt-2="{tilt2.toFixed(2)}deg" style:--tilt-3="{tilt3.toFixed(2)}deg">
	<div class="card-wrapper" bind:this={wrapperEl}>
		<!-- Card 3 (bottom of stack) -->
		<div class="card-layer card-layer-3" class:cta-layer={isCta}></div>

		<!-- Card 2: the date and link are on this sheet and show through where card 1 is torn -->
		<div class="card-layer card-layer-2" class:cta-layer={isCta}>
			{#if !isCta}{@render footer()}{/if}
		</div>

		<!-- Card 1 (top of stack) -->
		<div class="card-main">
			<div class="sheet" class:torn={!isCta} class:cta-main={isCta}>
				{#if featured}
					<div class="featured-star">
						<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5">
							<path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd" />
						</svg>
					</div>
				{/if}
				<!-- Top color bar (hidden for CTA) — one segment per tag -->
				{#if !isCta}
					<div class="card-top-bar">
						{#each barColors as color}
							<div class="card-top-bar-segment" style="background-color: {color}"></div>
						{/each}
					</div>
				{/if}

				<div class="card-content" class:cta-content={isCta}>
					<!-- Text content area -->
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<!-- svelte-ignore a11y_no_static_element_interactions -->
					<div 
						class="text-section" 
						class:text-section-overflow={isOverflowing && !isCta && !isExpanded} 
						class:text-section-clickable={(isOverflowing || isExpanded) && !isCta}
						bind:this={textSection}
						onclick={handleTextClick}
					>
						{#if title}
							<p class="font-serif text-xl" class:cta-title={isCta}>
								{title}
							</p>
						{/if}
						{#if content}
							<p class="text-lg font-normal mt-1 text-gray-600">
								{@html content}
							</p>
						{/if}
					</div>

					{#if isCta}{@render footer()}{/if}
				</div>

				{#if screenshot}
					<img class="card-screenshot" src={screenshot} alt="Screenshot of {title}" loading="lazy" />
				{/if}

				{#if !isCta}
					<div class="tear">
						{#if isOverflowing || isExpanded || isAnimating}
							<!-- svelte-ignore a11y_click_events_have_key_events -->
							<!-- svelte-ignore a11y_no_static_element_interactions -->
							<div class="read-more-pill" onclick={handleTextClick} class:read-more-expanded={isExpanded}>
								<span>{isExpanded ? 'SHOW LESS' : 'READ MORE'}</span>
								<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="size-3" class:rotate-180={isExpanded}>
									<path fill-rule="evenodd" d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
								</svg>
							</div>
						{/if}
						<!-- Unfilled above the line so the screenshot shows up to the torn edge -->
						<Wave fill={screenshot ? 'transparent' : undefined} id={screenshot ? 'clear' : undefined} />
					</div>
				{/if}
			</div>
		</div>

		<!-- Image notification (absolute positioned with custom Tailwind classes) -->
		{#if image}
			<div class="image-notification {imageClass}">
				<img src={image} alt={title || 'Card image'} class="w-full h-full object-cover" />
			</div>
		{/if}
	</div>
</div>

{#snippet footer()}
	<div class="footer-section" class:cta-footer={isCta}>
		{#if date}
			<p class="text-xs font-mono uppercase tracking-wider text-gray-400">{date}</p>
		{:else}
			<span></span>
		{/if}
		{#if href}
			<a 
				{href} 
				target={isExternal ? '_blank' : undefined} 
				rel={isExternal ? 'noopener noreferrer' : undefined}
				class="link-text squiggle-link flex items-center gap-1 text-xs font-mono uppercase tracking-wider transition-colors text-gray-400 hover:text-[#e76f51]" 
			>
				{linkText}
				<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="size-3">
					<path fill-rule="evenodd" d="M4.22 11.78a.75.75 0 0 1 0-1.06L9.44 5.5H5.75a.75.75 0 0 1 0-1.5h5.5a.75.75 0 0 1 .75.75v5.5a.75.75 0 0 1-1.5 0V6.56l-5.22 5.22a.75.75 0 0 1-1.06 0Z" clip-rule="evenodd" />
				</svg>
			</a>
		{/if}
	</div>
{/snippet}

<style>
	.card-wrapper {
		position: relative;
		width: 100%;
		overflow: visible;
	}

	/* A width-relative spacer sets the height: a 1x1 row is half the width plus ROW_EXTRA_PX, a 1x2 card spans two rows */
	.card-wrapper::before {
		content: '';
		display: block;
	}

	.card-1x1 .card-wrapper::before {
		padding-top: calc(50% + 20px);
	}

	.card-1x2 .card-wrapper::before {
		padding-top: calc(100% + 40px);
	}

	/* When expanded, wrapper grows to fit content */
	/* card-fit: a card with no body text is only as tall as its title */
	.card-expanded .card-wrapper::before,
	.card-fit .card-wrapper::before {
		display: none;
	}

	.card-layer {
		position: absolute;
		inset: 0;
		background: var(--bg-card);
		border-radius: 0 0 0.5rem 0.5rem;
		border: 1px solid var(--border-color);
		box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
		transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.card-layer-3 {
		transform: rotate(var(--tilt-3)) translateY(2px);
	}

	.card-layer-2 {
		transform: rotate(var(--tilt-2)) translateY(1px);
	}

	.group:hover .card-layer-3 {
		transform: rotate(calc(var(--tilt-3) + var(--dir-3) * 2deg)) translateY(4px) translateX(calc(var(--dir-3) * 4px));
	}

	.group:hover .card-layer-2 {
		transform: rotate(calc(var(--tilt-2) + var(--dir-2) * 1deg)) translateY(2px) translateX(calc(var(--dir-2) * 2px));
	}

	/* Height of the strip between the tear line and the bottom of the stack, where card 2 shows */
	.card-wrapper {
		--tear-gap: 3rem;
	}

	/* Card 1 itself is unpainted so card 2 shows through below its sheet */
	.card-main {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		pointer-events: none;
	}

	.sheet {
		position: relative;
		flex: 1;
		min-height: 0;
		display: flex;
		flex-direction: column;
		background: var(--bg-card);
		border-radius: 0 0 0.5rem 0.5rem;
		border: 1px solid var(--border-color);
		filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.1));
		pointer-events: auto;
	}

	.sheet.torn {
		margin-bottom: var(--tear-gap);
		border-bottom: none;
		border-radius: 0;
	}

	.card-top-bar {
		height: 6px;
		flex-shrink: 0;
		display: flex;
	}

	.card-top-bar-segment {
		flex: 1;
	}

	.card-content {
		padding: 1rem;
		flex: 1;
		display: flex;
		flex-direction: column;
		position: relative;
		min-height: 0;
		overflow: hidden;
	}

	.torn .card-content {
		padding-bottom: 0.5rem;
	}

	/* Title-only cards: same space below the title as above it */
	.card-fit .torn .card-content {
		padding-bottom: 1rem;
	}

	.text-section {
		flex: 1;
		overflow: hidden;
		min-height: 0;
	}

	/* Fills the lower part of the sheet edge to edge and runs into the tear, masked to the wave line;
	   the text above shrinks and gets READ MORE instead */
	.card-content:has(+ .card-screenshot) {
		flex: 0 1 auto;
	}

	.card-screenshot {
		flex: 1 1 0;
		min-height: 45%;
		width: 100%;
		margin-bottom: -8px;
		object-fit: cover;
		object-position: top;
		border-top: 1px solid var(--border-color);
		--wave: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22.5' height='16'%3E%3Cpath d='M0,0 L22.5,0 L22.5,8 C15,12 7.5,4 0,8 Z'/%3E%3C/svg%3E");
		-webkit-mask: linear-gradient(#000, #000) top / 100% calc(100% - 16px) no-repeat, var(--wave) left bottom / 22.5px 16px repeat-x;
		mask: linear-gradient(#000, #000) top / 100% calc(100% - 16px) no-repeat, var(--wave) left bottom / 22.5px 16px repeat-x;
	}

	.card-expanded .card-screenshot {
		flex: none;
		min-height: 0;
		aspect-ratio: 2 / 1;
	}

	.text-section-clickable {
		cursor: pointer;
	}

	.text-section-overflow {
		-webkit-mask-image: linear-gradient(to bottom, black calc(100% - 24px), transparent 100%);
		mask-image: linear-gradient(to bottom, black calc(100% - 24px), transparent 100%);
	}

	/* Expanded card: content flows naturally; the back cards keep their tilt and hover fan */
	.card-expanded {
		z-index: 10;
	}

	.card-expanded .card-main,
	.card-fit .card-main {
		position: relative;
		height: auto !important;
	}

	.card-expanded .sheet,
	.card-fit .sheet {
		flex: none;
	}

	.card-expanded .torn .card-content {
		padding-bottom: 1rem;
	}

	.card-expanded .text-section {
		flex: none;
		overflow: visible;
		height: auto !important;
		-webkit-mask-image: none;
		mask-image: none;
	}

	.card-expanded .card-content {
		overflow: visible;
		height: auto !important;
	}

	/* Straddles the sheet's bottom edge: the wave line is the tear, its shadow falls on card 2.
	   Kept inside the side borders so its fill doesn't paint over them. */
	.tear {
		position: absolute;
		left: 0;
		right: 0;
		bottom: -8px;
		height: 16px;
		z-index: 10;
	}

	.read-more-pill {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		z-index: 20;
		display: flex;
		align-items: center;
		gap: 0.25rem;
		padding: 0.25rem 0.75rem;
		background: var(--bg-card);
		border: 1px solid #e5e7eb;
		border-radius: 9999px;
		font-size: 0.625rem;
		font-family: ui-monospace, monospace;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: #6b7280;
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
		transition: all 0.2s ease;
		cursor: pointer;
	}

	.read-more-pill svg {
		transition: transform 0.2s ease;
	}

	.group:hover .read-more-pill {
		color: #e76f51;
		border-color: #e76f51;
	}

	.read-more-expanded {
		color: #e76f51;
		border-color: #e76f51;
	}

	/* Image notification - sticks out from card */
	.image-notification {
		position: absolute;
		z-index: 15;
		overflow: hidden;
		transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
	}

	.group:hover .image-notification {
		transform: scale(1.05);
	}


	.footer-section {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-top: 0.5rem;
		flex-shrink: 0;
	}

	.card-layer-2 > .footer-section {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		padding: 0 1rem 1rem;
	}

	/* CTA variant styles */
	.cta-layer,
	.cta-main {
		border-color: var(--accent-color);
	}

	.sheet.cta-main .cta-title {
		color: var(--accent-color);
	}

	.cta-content {
		padding: 1.5rem;
	}

	.cta-footer {
		padding-top: 1rem;
	}

	/* Featured star */
	.featured-star {
		position: absolute;
		top: 0.75rem;
		right: 0.75rem;
		color: #f59e0b;
		z-index: 10;
		filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.15));
	}
</style>
