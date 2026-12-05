<script lang="ts">
	import { tagColors } from '$lib/tags';
</script>

<!-- A text-free wireframe of the layout on mintlify.com/docs/quickstart. -->
<div class="docs-wireframe" aria-hidden="true">
	<div class="color-bar">{#each Object.values(tagColors) as color}<span style:background={color}></span>{/each}</div>
	<div class="topbar">
		<div class="brand"><i></i><b></b></div>
		<div class="search"><i></i><span></span><b></b></div>
		<div class="top-actions"><i></i><b></b></div>
	</div>
	<div class="tabs"><i class="selected"></i><i></i><i></i><span></span><i></i></div>
	<div class="doc-layout">
		<div class="sidebar">
			{#each [0, 1] as group}
				<div class="nav-group"><b></b>{#each [0, 1, 2, 3] as row}<div class:active={group === 0 && row === 1}><i></i><span></span></div>{/each}</div>
			{/each}
		</div>
		<div class="article">
			<div class="eyebrow"></div><div class="heading"></div>
			<div class="line"></div><div class="line short"></div>
			<div class="callout"><i></i><div><b></b><span></span></div></div>
			<div class="code-block"><div class="code-tabs"><i></i><i></i><span></span></div><div class="code-lines">{#each [1, 2, 3, 4] as n}<div><i></i><span style:width={`${46 + (n % 3) * 14}%`}></span></div>{/each}</div></div>
			<div class="next-pages">{#each [0, 1] as page}<div><i></i><b></b><span></span></div>{/each}</div>
		</div>
		<div class="toc"><b></b><i></i><i></i><i></i><i></i></div>
	</div>
</div>

<style>
	.docs-wireframe { --bone: #e5e5de; --strong: #cfd2c8; --wash: #f9f9f6; height: 380px; overflow: hidden; border: 1px solid var(--border-color); border-radius: 9px; background: var(--bg-card); box-shadow: 0 4px 7px #00000004, 0 22px 48px #00000008; text-align: left; }
	i, b { display: block; border-radius: 3px; }
	.color-bar { height: 4px; display: flex; }
	.color-bar span { flex: 1; }
	.topbar { height: 48px; display: flex; align-items: center; justify-content: space-between; padding: 0 26px; border-bottom: 1px solid var(--bone); }
	.brand { display: flex; align-items: center; gap: 8px; width: 20%; }
	.brand i { width: 16px; height: 16px; background: var(--strong); border-radius: 5px 2px; }
	.brand b { width: 67px; height: 9px; background: var(--strong); }
	.search { display: flex; align-items: center; gap: 8px; width: 34%; height: 26px; border: 1px solid var(--bone); padding: 0 10px; border-radius: 5px; background: var(--wash); }
	.search i { width: 8px; height: 8px; border: 1px solid var(--strong); border-radius: 50%; }
	.search span { width: 45%; height: 5px; background: var(--bone); border-radius: 2px; }
	.search b { width: 19px; height: 12px; background: var(--bone); margin-left: auto; }
	.top-actions { display: flex; align-items: center; justify-content: end; gap: 14px; width: 20%; }
	.top-actions i { width: 55px; height: 6px; background: var(--bone); }
	.top-actions b { width: 53px; height: 24px; background: #e5ebdf; }
	.tabs { display: flex; align-items: center; gap: 26px; padding: 0 26px; height: 35px; border-bottom: 1px solid var(--bone); }
	.tabs i { width: 58px; height: 5px; background: var(--bone); }
	.tabs .selected { position: relative; background: var(--strong); }
	.selected::after { content: ''; position: absolute; top: 18px; inset-inline: 0; height: 2px; background: #94a187; }
	.tabs span { flex: 1; }
	.doc-layout { display: grid; grid-template-columns: 21% minmax(0, 1fr) 16%; height: calc(100% - 87px); }
	.sidebar { padding: 22px 18px; border-right: 1px solid var(--bone); }
	.nav-group + .nav-group { margin-top: 22px; }
	.nav-group b { width: 49%; height: 5px; background: var(--strong); margin-bottom: 11px; }
	.nav-group > div { display: flex; align-items: center; gap: 7px; height: 21px; padding: 0 6px; border-radius: 3px; }
	.nav-group i { width: 6px; height: 6px; border: 1px solid var(--strong); }
	.nav-group span { width: 56%; height: 4px; border-radius: 2px; background: var(--bone); }
	.nav-group .active { background: #f0f3e9; }
	.article { padding: 23px 34px; }
	.eyebrow { width: 42px; height: 4px; background: var(--strong); margin-bottom: 10px; }
	.heading { width: 51%; height: 16px; border-radius: 3px; background: var(--strong); margin-bottom: 13px; }
	.line { height: 5px; background: var(--bone); border-radius: 2px; margin-top: 7px; }
	.short { width: 72%; }
	.callout { display: flex; align-items: center; gap: 10px; margin-top: 15px; padding: 11px; background: #f1f5ee; border: 1px solid #e5ebdf; border-radius: 4px; }
	.callout > i { width: 9px; height: 9px; border: 1px solid #a6b298; border-radius: 50%; }
	.callout > div { flex: 1; }
	.callout b, .callout span { display: block; width: 74%; height: 4px; background: #d5ddce; border-radius: 2px; }
	.callout span { width: 50%; margin-top: 5px; }
	.code-block { margin-top: 15px; border: 1px solid var(--bone); border-radius: 5px; background: var(--wash); overflow: hidden; }
	.code-tabs { display: flex; align-items: center; gap: 18px; height: 25px; border-bottom: 1px solid var(--bone); padding: 0 12px; }
	.code-tabs i { width: 35px; height: 4px; background: var(--strong); }
	.code-tabs i + i { background: var(--bone); }
	.code-tabs span { width: 8px; height: 8px; border: 1px solid var(--strong); margin-left: auto; border-radius: 2px; }
	.code-lines { display: grid; gap: 7px; padding: 13px; }
	.code-lines > div { display: flex; gap: 10px; align-items: center; }
	.code-lines i { width: 4px; height: 4px; background: var(--bone); }
	.code-lines span { height: 4px; background: var(--strong); border-radius: 2px; }
	.next-pages { display: flex; gap: 12px; margin-top: 15px; }
	.next-pages > div { flex: 1; padding: 11px; border: 1px solid var(--bone); border-radius: 4px; }
	.next-pages i { width: 10px; height: 10px; border: 1px solid var(--strong); margin-bottom: 8px; }
	.next-pages b, .next-pages span { display: block; height: 4px; width: 60%; background: var(--bone); margin-top: 6px; border-radius: 2px; }
	.toc { padding: 25px 16px; }
	.toc b { width: 64%; height: 5px; background: var(--strong); margin-bottom: 14px; }
	.toc i { width: 70%; height: 4px; background: var(--bone); margin-top: 12px; }
	.toc i:nth-child(3) { width: 50%; margin-left: 7px; }
	:global(html.dark) .docs-wireframe { --bone: #344151; --strong: #526072; --wash: #1a2535; }
	:global(html.dark) :is(.callout, .nav-group .active, .top-actions b) { background: #29362c; border-color: #3a493d; }
	:global(html.dark) :is(.callout b, .callout span) { background: #53604e; }
	@media (max-width: 600px) {
		.docs-wireframe { height: 260px; border-radius: 6px; }
		.topbar { height: 35px; padding: 0 12px; }
		.brand { width: 28%; gap: 5px; }
		.brand i { width: 12px; height: 12px; }
		.brand b { width: 41px; height: 7px; }
		.search { width: 43%; height: 20px; padding: 0 6px; }
		.top-actions { width: 16%; }
		.top-actions i { display: none; }
		.top-actions b { width: 35px; height: 18px; }
		.tabs { height: 27px; gap: 15px; padding: 0 12px; }
		.tabs i { width: 34px; height: 4px; }
		.selected::after { top: 14px; }
		.doc-layout { grid-template-columns: 24% minmax(0, 1fr); height: calc(100% - 66px); }
		.sidebar { padding: 15px 8px; }
		.nav-group > div { height: 17px; gap: 4px; padding: 0 2px; }
		.nav-group + .nav-group { margin-top: 16px; }
		.nav-group b { width: 65%; }
		.article { padding: 16px 15px; }
		.heading { height: 11px; margin-bottom: 9px; }
		.line { height: 4px; margin-top: 5px; }
		.eyebrow { margin-bottom: 8px; }
		.callout { margin-top: 11px; padding: 7px; }
		.code-block { margin-top: 10px; }
		.code-tabs { height: 20px; }
		.code-lines { gap: 6px; padding: 10px; }
		.toc, .next-pages { display: none; }
	}
</style>
