<script lang="ts">
	import { tagColors } from '$lib/tags';
	let { kind = 'page', large = false }: {
		kind?: 'page' | 'navigation' | 'cards' | 'reference' | 'agent' | 'skills' | 'prompt' | 'wizard';
		large?: boolean;
	} = $props();
</script>

<!-- Text-free placeholders, not a product UI or a loading state. -->
<div class="skeleton" class:large data-kind={kind} aria-hidden="true">
	{#if large}
		<div class="color-bar">{#each Object.values(tagColors) as color}<span style:background={color}></span>{/each}</div>
		<div class="browser-bar"><i></i><i></i><i></i><span></span></div>
	{/if}
	<div class="preview-body">
		{#if large || kind === 'navigation'}<div class="sidebar"><b></b><i></i><i></i><i></i><i></i></div>{/if}
		<div class="content">
			{#if kind === 'cards'}
				<div class="line heading"></div>
				<div class="cards">{#each [1, 2, 3] as card}<div><i class="tile"></i><i class="line"></i><i class="line short"></i></div>{/each}</div>
			{:else if kind === 'reference'}
				<div class="line heading"></div>
				<div class="reference">{#each [1, 2, 3] as row}<div><i></i><span></span><span></span></div>{/each}</div>
			{:else if kind === 'skills'}
				<div class="skill-list">{#each [1, 2, 3] as skill}<div><i></i><span class="line"></span><span class="dot"></span></div>{/each}</div>
			{:else if kind === 'wizard'}
				<div class="steps"><i></i><span></span><i></i><span></span><i></i></div>
				<div class="line"></div><div class="field"></div><div class="field short"></div>
			{:else if kind === 'prompt'}
				<div class="terminal"><div class="line"></div><div class="line short"></div><div class="cursor"></div></div>
			{:else if kind === 'agent'}
				<div class="agent-pages">{#each [1, 2] as page}<div><i class="line heading"></i><i class="line"></i><i class="line short"></i><i class="line"></i></div>{/each}</div>
			{:else}
				<div class="line heading"></div><div class="line"></div><div class="line short"></div>
				<div class="code"><i></i><i></i><i></i></div>
			{/if}
		</div>
	</div>
</div>

<style>
	.skeleton { --bone: #e3e3de; --bone-strong: #d2d3ca; --wash: #f7f7f3; height: 95px; padding: 8px 6px; text-align: left; }
	i, b { display: block; font-style: normal; }
	.preview-body { display: flex; height: 100%; gap: 12px; }
	.content { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: center; gap: 7px; }
	.line { display: block; width: 100%; height: 5px; border-radius: 2px; background: var(--bone); }
	.heading { width: 58%; height: 8px; margin-bottom: 3px; background: var(--bone-strong); }
	.short { width: 65%; }
	.code { display: grid; gap: 5px; padding: 8px 10px; background: var(--wash); border: 1px solid var(--bone); border-radius: 3px; }
	.code i { height: 4px; width: 70%; background: var(--bone-strong); border-radius: 2px; }
	.code i:nth-child(2) { width: 45%; }
	.code i:last-child { width: 60%; }
	.sidebar { width: 28%; border-right: 1px solid var(--bone); padding: 7px 10px 7px 0; display: grid; align-content: start; gap: 9px; }
	.sidebar b, .sidebar i { width: 80%; height: 5px; background: var(--bone); border-radius: 2px; }
	.sidebar b { height: 7px; width: 90%; background: var(--bone-strong); margin-bottom: 3px; }
	.sidebar i:nth-child(3) { width: 60%; }
	.cards { display: flex; gap: 6px; }
	.cards > div { display: grid; flex: 1; gap: 6px; padding: 6px; border: 1px solid var(--bone); border-radius: 3px; }
	.tile { height: 26px; background: var(--wash); border-radius: 2px; }
	.reference { display: grid; }
	.reference > div { display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--bone); padding: 8px 0; }
	.reference i { width: 22%; height: 5px; border-radius: 2px; background: var(--bone-strong); }
	.reference span { width: 28%; height: 4px; background: var(--bone); border-radius: 2px; }
	.skill-list { display: grid; gap: 6px; }
	.skill-list > div { display: flex; align-items: center; gap: 9px; padding: 6px 8px; border: 1px solid var(--bone); border-radius: 3px; }
	.skill-list i { width: 11px; height: 11px; border-radius: 2px; background: var(--bone-strong); flex-shrink: 0; }
	.skill-list .line { width: 60%; }
	.dot { width: 5px; height: 5px; border-radius: 50%; background: var(--bone); margin-left: auto; }
	.steps { display: flex; align-items: center; justify-content: center; margin-bottom: 8px; }
	.steps i { height: 9px; width: 9px; border-radius: 50%; background: var(--bone-strong); }
	.steps span { height: 1px; width: 25px; background: var(--bone); }
	.field { height: 14px; border: 1px solid var(--bone); border-radius: 2px; }
	.terminal { display: grid; gap: 9px; background: var(--wash); border: 1px solid var(--bone); padding: 15px 12px; border-radius: 3px; }
	.cursor { width: 5px; height: 8px; background: var(--bone-strong); }
	.agent-pages { display: flex; gap: 8px; }
	.agent-pages > div { display: grid; gap: 8px; flex: 1; padding: 11px 9px; border: 1px solid var(--bone); border-radius: 3px; }
	.agent-pages > div:last-child { background: var(--wash); }
	.large { position: relative; height: 190px; padding: 0; border: 1px solid var(--border-color); border-radius: 6px; background: var(--bg-card); box-shadow: 0 2px 3px #00000005, 0 14px 30px #00000007; overflow: hidden; }
	.color-bar { display: flex; height: 4px; }
	.color-bar span { flex: 1; }
	.browser-bar { height: 29px; border-bottom: 1px solid var(--bone); display: flex; align-items: center; gap: 4px; padding: 0 14px; }
	.browser-bar i { width: 5px; height: 5px; border-radius: 50%; background: var(--bone-strong); }
	.browser-bar > span { width: 36%; height: 7px; background: var(--wash); border: 1px solid var(--bone); margin: 0 auto; border-radius: 3px; }
	.large .preview-body { height: 156px; gap: 24px; padding: 19px 30px; }
	.large .sidebar { width: 23%; padding-right: 22px; gap: 12px; }
	.large .content { gap: 9px; }
	.large .heading { height: 10px; width: 53%; }
	.large .code { padding: 11px; margin-top: 2px; }
	:global(html.dark) .skeleton { --bone: #3b4656; --bone-strong: #526072; --wash: #263244; }
	@media (max-width: 480px) {
		.skeleton { height: 80px; padding: 4px 0; }
		.preview-body { gap: 8px; }
		.large { height: 165px; padding: 0; }
		.large .preview-body { height: 130px; padding: 15px 20px; gap: 18px; }
		.large .sidebar { padding-right: 14px; gap: 9px; }
		.large .content { gap: 6px; }
		.large .code { padding: 9px; }
		.cards { gap: 4px; }
		.cards > div { padding: 4px; }
		.agent-pages { gap: 5px; }
		.agent-pages > div { padding: 9px 6px; }
		.skill-list > div { padding: 5px 6px; gap: 6px; }
		.skill-list i { width: 9px; height: 9px; }
	}
</style>
