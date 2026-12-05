<script lang="ts">
	import { onDestroy } from 'svelte';
	let quickStep = $state(0);
	let quickRunning = $state(false);
	let quickTimer: ReturnType<typeof setInterval> | undefined;
	let navOpen = $state(true);
	let navPage = $state('Quickstart');
	let apiSent = $state(false);
	let recipeStep = $state(0);
	let agentReady = $state(false);
	let skillLoaded = $state(false);
	let copied = $state(false);
	let copyFailed = $state(false);
	let wizardStep = $state(0);
	const prompt = 'Read docs.example.com/quickstart. Inspect this repo, install the SDK, and make one working API call. Verify the result.';
	const quickSteps = ['Install', 'Connect', 'First call'];
	const quickStatus = ['From a blank terminal to a first response.', 'SDK installed. Next, connect your key.', 'Connected. Making your first call…', 'First response received. You’re ready.'];
	function runQuickstart() {
		if (quickRunning) return;
		if (quickStep === 3) quickStep = 0;
		quickRunning = true;
		quickTimer = setInterval(() => {
			quickStep += 1;
			if (quickStep === 3) { clearInterval(quickTimer); quickRunning = false; }
		}, 650);
	}
	onDestroy(() => { if (quickTimer) clearInterval(quickTimer); });
	async function copyPrompt() {
		try { await navigator.clipboard.writeText(prompt); copied = true; copyFailed = false; }
		catch { copyFailed = true; copied = false; }
	}
</script>

{#snippet icon(kind: string)}
	<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
		{#if kind === 'check'}<path d="m5 12 4 4L19 6" />
		{:else if kind === 'file'}<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8Z" /><path d="M14 3v6h5M8 13h8M8 17h5" />
		{:else if kind === 'arrow'}<path d="M4 12h16m-6-6 6 6-6 6" />
		{:else if kind === 'terminal'}<path d="m5 7 5 5-5 5m9 0h5" />
		{:else if kind === 'key'}<circle cx="8" cy="9" r="4" /><path d="m11 12 8 8m-3-3 3-3m-6 0 3-3" />
		{:else if kind === 'box'}<path d="m12 3 9 5v9l-9 5-9-5V8Zm0 10 9-5M12 13 3 8m9 5v9M7 5.8l9 5" />
		{:else if kind === 'copy'}<rect x="8" y="8" width="12" height="13" rx="2" /><path d="M16 8V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h4" />
		{:else if kind === 'spark'}<path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3Z" />
		{:else if kind === 'folder'}<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11H3Z" />
		{:else}<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20" />{/if}
	</svg>
{/snippet}

<div class="toolkit-grid">
	<article class="tile quickstarts">
		<div class="tile-heading"><h3>Quickstarts</h3><span class="hint">Zero → first response</span></div>
		<div class="quick-art dotted">
			<span class="orbit orbit-one"></span><span class="orbit orbit-two"></span>
			<div class="start-label"><span class="tiny-dot"></span> THE SHORTEST PATH TO BUILDING</div>
			<div class="terminal-paper">
				<div class="paper-bar"><span class="traffic"><i></i><i></i><i></i></span><span>your first five minutes</span><span>⌘</span></div>
				<div class="terminal-lines">
					<p><span>01</span><code><b>$</b> npm install @acme/sdk</code>{#if quickStep > 0}<i class="line-check">✓</i>{/if}</p>
					<p class:waiting={quickStep < 1}><span>02</span><code><b>$</b> acme connect</code>{#if quickStep > 1}<i class="line-check">✓</i>{/if}</p>
					<p class:waiting={quickStep < 2}><span>03</span><code><b>$</b> acme hello</code>{#if quickStep > 2}<i class="line-check">✓</i>{/if}</p>
					<div class="first-response" class:received={quickStep === 3}><span class="tiny-dot"></span><code>{quickStep === 3 ? '200 OK · hello, world.' : 'waiting for your first response_'}</code></div>
				</div>
			</div>
			<div class="path-nodes" aria-label="Quickstart progress">
				{#each quickSteps as step, i}<div class:done={quickStep > i}><span class="path-circle">{#if quickStep > i}{@render icon('check')}{:else}{@render icon(['box', 'key', 'terminal'][i])}{/if}</span><span>{step}</span></div>{/each}
			</div>
			<button class="demo-button" type="button" onclick={runQuickstart} aria-disabled={quickRunning}>{quickRunning ? 'Running preview…' : quickStep === 3 ? 'Run it again' : 'Run quickstart'}{@render icon(quickStep === 3 ? 'check' : 'arrow')}</button>
			<p class="art-caption" aria-live="polite">{quickStatus[quickStep]}</p>
		</div>
	</article>

	<article class="tile navigation">
		<div class="tile-heading"><h3>Navigation</h3><span class="hint">A place for every page</span></div>
		<div class="navigation-art">
			<div class="page-tree"><button class="folder" type="button" aria-expanded={navOpen} onclick={() => navOpen = !navOpen}>{@render icon('folder')}<span>Get started</span><span class:open={navOpen} class="chevron">›</span></button>
				{#if navOpen}<div class="tree-children">{#each ['Overview', 'Quickstart', 'API reference'] as page}<button type="button" class:selected={navPage === page} aria-pressed={navPage === page} onclick={() => navPage = page}><i></i>{page}</button>{/each}</div>{/if}
			</div>
			<div class="destination" aria-live="polite"><span class="page-corner"></span>{@render icon('file')}<strong>{navPage}</strong><span class="rule"></span><span class="rule short"></span><span class="location"><i></i>you are here</span></div>
		</div>
	</article>

	<article class="tile reference">
		<div class="tile-heading"><h3>API reference</h3><span class="hint">Request. Response. Understood.</span></div>
		<div class="api-art"><div class="request-header"><span class="method">POST</span><code>/v1/projects</code><span class="demo-label">PREVIEW</span></div>
			<div class="request-flow"><code><span>{'{'}</span><br />&nbsp; name: <b>"hello-world"</b><br /><span>{'}'}</span></code><div class="request-arrow" class:sent={apiSent}>{@render icon('arrow')}</div><div class="response" class:sent={apiSent} aria-live="polite"><span class="tiny-dot"></span><strong>{apiSent ? '200 OK' : '— — —'}</strong><code>{apiSent ? 'id: "prj_01"' : 'response'}</code></div></div>
			<button class="text-action" type="button" aria-label={apiSent ? 'Reset API preview request' : 'Send API preview request'} onclick={() => apiSent = !apiSent}>{apiSent ? 'Reset request' : 'Send request'}{@render icon('arrow')}</button>
		</div>
	</article>

	<article class="tile cookbooks">
		<div class="tile-heading"><h3>Cookbooks</h3><span class="hint">Real things to build</span></div>
		<div class="recipe-art dotted"><div class="recipe-shadow"></div><div class="recipe-paper"><span class="recipe-eyebrow">RECIPE / 004</span><strong>Ship a webhook.</strong><span class="recipe-desc">One working pattern, end to end.</span><div class="recipe-route">{#each ['Receive', 'Verify', 'Handle'] as step, i}<div class:done={recipeStep > i}><span>{recipeStep > i ? '✓' : '0' + (i + 1)}</span><small>{step}</small></div>{/each}</div><div class="recipe-footer"><code aria-live="polite">{['event.received', 'signature.verified', 'handler.complete', '✓ ready to ship'][recipeStep]}</code><span>↗</span></div></div></div>
		<button class="text-action" type="button" onclick={() => recipeStep = (recipeStep + 1) % 4}>{recipeStep === 3 ? 'Replay recipe' : recipeStep ? 'Next step' : 'Follow the recipe'}{@render icon('arrow')}</button>
	</article>

	<article class="tile agent-pages">
		<div class="tile-heading"><h3>Agent-readable pages</h3><span class="hint">Same knowledge. No extra noise.</span></div>
		<div class="agent-art dotted"><div class="human-page document-paper"><div class="doc-address"><span class="tiny-dot"></span>docs / quickstart</div><strong>Build something.</strong><span class="rule"></span><span class="rule short"></span><div class="mini-code"><span>$</span> acme hello</div><div class="document-bottom"><i></i><span class="rule"></span></div><span class="paper-tag">FOR YOUR DEVELOPERS</span></div>
			<div class="conversion"><span class="connection"></span><button type="button" class:converted={agentReady} aria-label="Generate agent-readable page" aria-pressed={agentReady} onclick={() => agentReady = !agentReady}>{@render icon(agentReady ? 'check' : 'arrow')}</button><span>.md</span></div>
			<div class="agent-page document-paper" class:ready={agentReady} aria-live="polite"><div class="doc-address">{@render icon('code')} quickstart.md</div>{#if agentReady}<code class="markdown"><b># Quickstart</b><br /><br />1. Install the SDK<br />2. Add your API key<br />3. Make your first call<br /><br /><span>→ POST /v1/projects</span></code>{:else}<div class="markdown-placeholder"><span>#</span><i></i><i></i><i></i><small>One click. Agent-ready.</small></div>{/if}<span class="paper-tag">{agentReady ? '✓ READY FOR YOUR AGENTS' : 'FOR YOUR CODING AGENTS'}</span></div>
		</div>
	</article>

	<article class="tile skills">
		<div class="tile-heading"><h3>Skills</h3><span class="hint">Know how, built in</span></div>
		<div class="skill-art dotted"><div class="skill-file" class:loaded={skillLoaded}>{@render icon(skillLoaded ? 'check' : 'file')}<div><strong>SKILL.md</strong><span>your product, understood.</span></div><span class="file-fold"></span></div><div class="skill-wires"><i></i><i></i><i></i></div><div class="skill-capabilities">{#each ['Discover', 'Build', 'Verify'] as label}<span class:loaded={skillLoaded}>{@render icon(skillLoaded ? 'check' : 'spark')}<small>{label}</small></span>{/each}</div></div>
		<button class="text-action" type="button" aria-pressed={skillLoaded} onclick={() => skillLoaded = !skillLoaded}>{skillLoaded ? 'Skill loaded · reset' : 'Load the skill'}{@render icon(skillLoaded ? 'check' : 'arrow')}</button>
	</article>

	<article class="tile prompts">
		<div class="tile-heading"><h3>Setup prompts</h3><span class="hint">A good first instruction</span></div>
		<div class="prompt-art"><span class="prompt-star">{@render icon('spark')}</span><span class="prompt-eyebrow">A HEAD START FOR YOUR AGENT</span><p>Read the docs.<br />Understand this repo.<br />Build the first thing.</p><div class="prompt-context"><span class="context-chip">{@render icon('file')}docs</span><span>+</span><span class="context-chip">{@render icon('folder')}your repo</span><span>→</span><span class="context-result">{@render icon('check')}</span></div></div>
		<button class="text-action" type="button" onclick={copyPrompt}>{@render icon(copied ? 'check' : 'copy')}<span aria-live="polite">{copyFailed ? 'Could not copy. Try again.' : copied ? 'Prompt copied' : 'Copy the setup prompt'}</span></button>
	</article>

	<article class="tile wizards">
		<div class="tile-heading"><h3>Installation wizards</h3><span class="hint">No missed steps</span></div>
		<div class="wizard-art"><div class="wizard-heading">{@render icon(wizardStep === 3 ? 'check' : 'box')}<strong>{wizardStep === 3 ? 'You’re all set.' : 'Make yourself at home.'}</strong><span>{wizardStep}/3</span></div><ol>{#each ['Check environment', 'Connect your key', 'Verify installation'] as step, i}<li class:done={wizardStep > i} class:current={wizardStep === i}><span>{wizardStep > i ? '✓' : i + 1}</span>{step}{#if wizardStep === i}<i></i>{/if}</li>{/each}</ol><div class="install-progress" aria-label={`${wizardStep} of 3 installation steps complete`}>{#each [1, 2, 3] as n}<span class:done={wizardStep >= n}></span>{/each}</div></div>
		<button class="text-action" type="button" onclick={() => wizardStep = (wizardStep + 1) % 4}><span aria-live="polite">{wizardStep === 3 ? 'Start again' : ['Check environment', 'Connect key', 'Verify installation'][wizardStep]}</span>{@render icon(wizardStep === 3 ? 'check' : 'arrow')}</button>
	</article>
</div>

<style>
	.toolkit-grid { --bone: #dfe2da; --wash: #f7f8f3; --ink: #53604e; --accent-wash: #f5ece5; --accent-ink: #a34325; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 18px; text-align: left; }
	.tile { box-sizing: border-box; min-width: 0; overflow: hidden; border: 1px solid var(--border-color); border-radius: 12px; padding: 23px; background: var(--bg-card); box-shadow: inset 0 2px 5px #00000002, 0 3px 8px #00000002; }
	.quickstarts { grid-column: span 7; grid-row: span 2; padding-bottom: 0; height: 475px; }
	.navigation, .reference { grid-column: span 5; }
	.navigation { height: 247px; }
	.reference { height: 210px; }
	.cookbooks, .skills, .prompts, .wizards { grid-column: span 4; }
	.cookbooks, .agent-pages { height: 302px; }
	.skills, .prompts, .wizards { height: 253px; }
	.agent-pages { grid-column: span 8; }
	.tile-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 22px; }
	h3 { margin: 0; font: 550 16px/1.35 'Inter', sans-serif; letter-spacing: -.4px; color: var(--text-primary); }
	.hint { font-size: 10px; color: var(--text-secondary); }
	button { font: inherit; cursor: pointer; color: var(--text-secondary); }
	button:hover { color: var(--text-primary); }
	button[aria-disabled='true'] { cursor: wait; }
	button:focus-visible { outline: 2px solid var(--accent-color); outline-offset: 4px; }
	svg { width: 18px; height: 18px; flex-shrink: 0; }
	code { font-family: 'SFMono-Regular', Consolas, monospace; }
	.dotted { background-image: radial-gradient(var(--bone) .65px, transparent .65px); background-size: 13px 13px; }
	.tiny-dot { display: inline-block; width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex-shrink: 0; }
	.rule { display: block; height: 4px; width: 100%; background: var(--bone); border-radius: 2px; }
	.rule.short { width: 65%; }
	.demo-button { display: inline-flex; align-items: center; justify-content: center; gap: 24px; border: 1px solid var(--border-color); border-radius: 5px; padding: 10px 14px; background: var(--bg-card); color: var(--text-primary); font-size: 10px; }
	.demo-button:hover:not([aria-disabled='true']) { border-color: var(--accent-ink); color: var(--accent-ink); }
	.demo-button svg { width: 14px; height: 14px; }
	.text-action { display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; min-height: 31px; font-size: 10px; color: var(--accent-ink); }
	.text-action svg { width: 14px; height: 14px; }
	.quick-art { position: relative; box-sizing: border-box; height: calc(100% - 44px); display: flex; flex-direction: column; align-items: center; justify-content: center; margin: 0 -23px; padding: 12px 26px 20px; isolation: isolate; }
	.orbit { position: absolute; width: 370px; height: 370px; border: 1px solid var(--bone); border-radius: 50%; z-index: -1; opacity: .45; }
	.orbit-two { width: 275px; height: 275px; }
	.start-label { display: flex; align-items: center; gap: 7px; font: 8px monospace; letter-spacing: 1.1px; color: var(--text-secondary); margin-bottom: 14px; }
	.start-label .tiny-dot { background: var(--accent-ink); }
	.terminal-paper { position: relative; width: 100%; max-width: 415px; border: 1px solid var(--border-color); border-radius: 7px; background: var(--bg-card); box-shadow: 0 9px 0 -5px var(--wash), 0 9px 0 -4px var(--bone), 0 18px 30px #00000008; transform: rotate(-2deg); }
	.paper-bar { display: flex; justify-content: space-between; align-items: center; padding: 12px 14px; border-bottom: 1px solid var(--border-color); font: 8px monospace; color: var(--text-muted); }
	.traffic { display: flex; gap: 4px; }
	.traffic i { width: 4px; height: 4px; border: 1px solid var(--text-muted); border-radius: 50%; }
	.terminal-lines { padding: 17px 17px 13px; }
	.terminal-lines p { display: flex; align-items: center; gap: 13px; margin: 0 0 14px; font-size: 10px; transition: opacity .3s; }
	.terminal-lines p > span { color: var(--text-muted); font: 8px monospace; }
	.terminal-lines b { color: var(--accent-ink); font-weight: 400; margin-right: 4px; }
	.waiting { opacity: .35; }
	.line-check { font-style: normal; color: var(--ink); margin-left: auto; }
	.first-response { display: flex; gap: 7px; align-items: center; border-top: 1px dashed var(--bone); padding-top: 12px; font-size: 8px; color: var(--text-muted); }
	.first-response.received { color: var(--ink); }
	.path-nodes { display: flex; width: 86%; max-width: 330px; justify-content: space-between; margin: 18px 0 14px; position: relative; }
	.path-nodes::before { content: ''; position: absolute; top: 15px; left: 12%; right: 12%; border-top: 1px dashed var(--bone); z-index: -1; }
	.path-nodes > div { display: grid; justify-items: center; gap: 8px; color: var(--text-muted); font-size: 9px; }
	.path-circle { width: 32px; height: 32px; display: grid; place-items: center; border: 1px solid var(--bone); border-radius: 50%; background: var(--bg-card); }
	.path-circle svg { width: 15px; height: 15px; }
	.path-nodes .done { color: var(--accent-ink); }
	.done .path-circle { background: var(--accent-wash); border-color: var(--accent-ink); }
	.art-caption { margin: 11px 0 0; color: var(--text-secondary); font-size: 9px; text-align: center; min-height: 14px; }
	.navigation-art { display: grid; grid-template-columns: 1.15fr 1fr; align-items: center; gap: 22px; min-height: 151px; }
	.page-tree { align-self: start; padding-top: 9px; }
	.folder { display: flex; align-items: center; gap: 7px; font-size: 10px; width: 100%; text-align: left; }
	.folder svg { width: 15px; height: 15px; color: var(--accent-ink); }
	.chevron { margin-left: auto; font-size: 17px; transition: transform .2s; }
	.chevron.open { transform: rotate(90deg); }
	.tree-children { margin: 9px 0 0 7px; padding-left: 12px; border-left: 1px solid var(--bone); }
	.tree-children button { display: flex; align-items: center; gap: 7px; width: 100%; min-height: 30px; padding: 5px 7px; border-radius: 4px; text-align: left; font-size: 9px; position: relative; }
	.tree-children button::before { content: ''; position: absolute; width: 10px; left: -12px; top: 50%; border-top: 1px solid var(--bone); }
	.tree-children i { height: 7px; width: 5px; border: 1px solid currentColor; border-radius: 1px; }
	.tree-children .selected { color: var(--accent-ink); background: var(--accent-wash); }
	.destination { position: relative; padding: 16px 13px 12px; min-height: 135px; border: 1px solid var(--border-color); border-radius: 3px 10px 3px 3px; box-shadow: 4px 4px 0 var(--wash); transform: rotate(3deg); }
	.destination > svg { color: var(--text-muted); width: 17px; height: 17px; }
	.destination strong { display: block; margin: 10px 0 12px; font-size: 10px; font-weight: 500; }
	.destination .rule { margin-top: 6px; height: 3px; }
	.location { display: flex; align-items: center; gap: 5px; font: 8px 'Shantell Sans', cursive; color: var(--accent-ink); margin-top: 15px; }
	.location i { width: 4px; height: 4px; background: currentColor; border-radius: 50%; }
	.page-corner { position: absolute; right: -1px; top: -1px; border: 6px solid var(--wash); border-left-color: var(--bone); border-bottom-color: var(--bone); }
	.api-art { min-height: 118px; }
	.request-header { display: flex; align-items: center; gap: 8px; font-size: 10px; }
	.method { padding: 4px 5px; background: var(--accent-wash); color: var(--accent-ink); font: 8px monospace; border-radius: 3px; }
	.demo-label { margin-left: auto; font: 7px monospace; letter-spacing: 1px; color: var(--text-muted); }
	.request-flow { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 10px 0 5px; }
	.request-flow > code { font-size: 9px; line-height: 1.8; color: var(--text-secondary); }
	.request-flow b { font-weight: 400; color: var(--ink); }
	.request-arrow { flex: 1; display: flex; justify-content: center; color: var(--bone); }
	.request-arrow svg { width: 35px; }
	.request-arrow.sent { color: var(--accent-ink); }
	.response { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; width: 94px; padding: 8px 10px; border: 1px dashed var(--bone); border-radius: 5px; color: var(--text-muted); }
	.response strong { font: 10px monospace; }
	.response code { width: 100%; margin-top: 4px; font-size: 8px; }
	.response.sent { color: var(--ink); border-style: solid; background: var(--wash); }
	.recipe-art { position: relative; height: 170px; display: grid; place-items: center; isolation: isolate; margin: 0 -6px 8px; pointer-events: none; }
	.recipe-shadow { position: absolute; width: 80%; height: 148px; border: 1px solid var(--bone); border-radius: 5px; background: var(--wash); transform: rotate(6deg); }
	.recipe-paper { position: relative; box-sizing: border-box; width: 87%; height: 148px; padding: 12px; border: 1px solid var(--border-color); border-radius: 5px; background: var(--bg-card); transform: rotate(-3deg); box-shadow: 0 10px 20px #00000005; }
	.recipe-eyebrow { font: 7px monospace; letter-spacing: 1px; color: var(--accent-ink); }
	.recipe-paper > strong { display: block; font: 500 20px/1.15 'Fraunces', Georgia, serif; margin-top: 5px; letter-spacing: -.6px; }
	.recipe-desc { display: block; color: var(--text-secondary); font-size: 7px; line-height: 1.4; margin-top: 4px; }
	.recipe-route { display: flex; justify-content: space-between; position: relative; margin: 10px 0 8px; }
	.recipe-route::before { content: ''; position: absolute; top: 10px; left: 10%; right: 10%; border-top: 1px solid var(--bone); z-index: -1; }
	.recipe-route > div { display: grid; justify-items: center; gap: 4px; color: var(--text-muted); }
	.recipe-route > div > span { display: grid; place-items: center; width: 18px; height: 18px; background: var(--bg-card); border: 1px solid var(--bone); border-radius: 50%; font: 7px monospace; }
	.recipe-route small { font-size: 7px; line-height: 1.4; }
	.recipe-route .done { color: var(--accent-ink); }
	.recipe-route .done > span { border-color: currentColor; background: var(--accent-wash); }
	.recipe-footer { display: flex; justify-content: space-between; padding-top: 6px; border-top: 1px dashed var(--bone); color: var(--text-secondary); font-size: 9px; line-height: 1.2; }
	.recipe-footer code { font-size: 7px; }
	.agent-art { min-height: 210px; display: flex; align-items: center; justify-content: center; gap: 15px; padding: 0 18px; }
	.document-paper { position: relative; width: 41%; min-width: 0; min-height: 196px; border: 1px solid var(--border-color); border-radius: 5px; padding: 15px; background: var(--bg-card); box-shadow: 0 10px 20px #00000004; }
	.human-page { transform: rotate(-4deg); }
	.doc-address { display: flex; align-items: center; gap: 5px; font: 7px monospace; color: var(--text-muted); margin-bottom: 17px; }
	.doc-address svg { width: 12px; height: 12px; }
	.document-paper > strong { display: block; font: 500 20px/1.1 'Fraunces', Georgia, serif; margin-bottom: 13px; letter-spacing: -.4px; }
	.document-paper > .rule { margin-top: 7px; height: 3px; }
	.mini-code { margin-top: 15px; padding: 9px; background: var(--wash); border: 1px solid var(--bone); border-radius: 3px; font: 8px monospace; }
	.mini-code > span { color: var(--accent-ink); margin-right: 4px; }
	.document-bottom { display: flex; gap: 7px; align-items: center; margin: 10px 0 24px; }
	.document-bottom > i { width: 6px; height: 6px; border: 1px solid var(--bone); border-radius: 50%; }
	.document-bottom .rule { height: 3px; width: 65%; }
	.paper-tag { position: absolute; bottom: 11px; left: 15px; font: 6px monospace; letter-spacing: .7px; color: var(--text-muted); }
	.conversion { position: relative; display: grid; justify-items: center; gap: 8px; color: var(--accent-ink); font: 9px monospace; }
	.conversion button { display: grid; place-items: center; width: 36px; height: 36px; border: 1px solid var(--bone); border-radius: 50%; background: var(--bg-card); color: var(--accent-ink); }
	.conversion button:hover, .conversion button.converted { background: var(--accent-wash); border-color: var(--accent-ink); }
	.connection { position: absolute; top: 18px; left: -18px; right: -18px; border-top: 1px dashed var(--bone); z-index: -1; }
	.agent-page { transform: rotate(3deg); border-style: dashed; }
	.agent-page.ready { border-style: solid; background: var(--wash); }
	.markdown { display: block; font-size: 8px; line-height: 1.55; color: var(--text-secondary); }
	.markdown b, .markdown > span { color: var(--ink); font-weight: 500; }
	.markdown-placeholder { display: grid; gap: 8px; }
	.markdown-placeholder > span { font: 25px monospace; color: var(--bone); }
	.markdown-placeholder > i { display: block; height: 3px; background: var(--bone); width: 80%; }
	.markdown-placeholder > i:nth-child(3) { width: 64%; }
	.markdown-placeholder small { color: var(--text-muted); font: 9px 'Shantell Sans', cursive; margin-top: 10px; }
	.skill-art { min-height: 130px; display: flex; flex-direction: column; align-items: center; justify-content: center; }
	.skill-file { position: relative; display: flex; align-items: center; gap: 11px; padding: 12px 21px 12px 14px; background: var(--bg-card); border: 1px solid var(--bone); border-radius: 4px; transform: rotate(-3deg); box-shadow: 4px 4px 0 var(--wash); }
	.skill-file > svg { width: 26px; height: 30px; color: var(--accent-ink); }
	.skill-file strong { display: block; font: 11px monospace; }
	.skill-file div > span { display: block; font-size: 7px; color: var(--text-secondary); margin-top: 5px; }
	.skill-file.loaded { border-color: var(--accent-ink); }
	.file-fold { position: absolute; right: 0; top: 0; width: 8px; height: 8px; border-left: 1px solid var(--bone); border-bottom: 1px solid var(--bone); background: var(--wash); }
	.skill-wires { position: relative; height: 25px; width: 64%; border-top: 1px solid var(--bone); margin-top: 18px; }
	.skill-wires::before { content: ''; position: absolute; top: -19px; height: 18px; left: 50%; border-left: 1px solid var(--bone); }
	.skill-wires i { position: absolute; top: 0; height: 22px; border-left: 1px solid var(--bone); }
	.skill-wires i:nth-child(2) { left: 50%; }
	.skill-wires i:nth-child(3) { right: 0; }
	.skill-capabilities { display: flex; justify-content: space-between; width: 91%; margin-top: -12px; }
	.skill-capabilities > span { display: grid; justify-items: center; gap: 7px; color: var(--text-muted); }
	.skill-capabilities svg { padding: 6px; width: 29px; height: 29px; border: 1px solid var(--bone); border-radius: 7px; background: var(--bg-card); }
	.skill-capabilities small { font-size: 8px; }
	.skill-capabilities .loaded { color: var(--accent-ink); }
	.skill-capabilities .loaded svg { background: var(--accent-wash); border-color: var(--accent-ink); }
	.prompt-art { position: relative; min-height: 130px; padding: 0 5px; }
	.prompt-star { position: absolute; top: 2px; right: 3px; color: var(--accent-ink); transform: rotate(13deg); }
	.prompt-star svg { width: 26px; height: 26px; }
	.prompt-eyebrow { font: 7px monospace; letter-spacing: 1px; color: var(--text-muted); }
	.prompt-art p { margin: 10px 0 12px; font: 500 20px/1.2 'Fraunces', Georgia, serif; letter-spacing: -.7px; }
	.prompt-context { display: flex; gap: 7px; align-items: center; font: 9px monospace; color: var(--text-muted); }
	.context-chip { display: flex; align-items: center; gap: 4px; border: 1px solid var(--bone); border-radius: 4px; padding: 5px; color: var(--text-secondary); background: var(--wash); font: 8px monospace; }
	.context-chip svg { width: 11px; height: 11px; }
	.context-result { display: grid; place-items: center; color: var(--accent-ink); }
	.context-result svg { width: 13px; height: 13px; }
	.wizard-art { min-height: 130px; }
	.wizard-heading { display: flex; align-items: center; gap: 7px; padding: 5px 0 9px; border-bottom: 1px solid var(--bone); }
	.wizard-heading svg { width: 16px; height: 16px; color: var(--accent-ink); }
	.wizard-heading strong { font-size: 10px; font-weight: 500; }
	.wizard-heading > span { font: 8px monospace; color: var(--text-muted); margin-left: auto; }
	.wizard-art ol { list-style: none; margin: 8px 0; padding: 0; }
	.wizard-art li { display: flex; align-items: center; gap: 8px; min-height: 22px; font-size: 9px; color: var(--text-muted); }
	.wizard-art li > span { display: grid; place-items: center; height: 16px; width: 16px; border: 1px solid var(--bone); border-radius: 50%; font: 7px monospace; }
	.wizard-art li.current { color: var(--text-primary); }
	.wizard-art li.current > i { width: 4px; height: 4px; border-radius: 50%; background: var(--accent-ink); margin-left: auto; }
	.wizard-art li.done { color: var(--ink); }
	.wizard-art li.done > span { background: var(--wash); }
	.install-progress { display: flex; gap: 4px; }
	.install-progress > span { height: 3px; border-radius: 2px; background: var(--bone); flex: 1; }
	.install-progress > span.done { background: var(--accent-ink); }
	:global(html.dark) .toolkit-grid { --bone: #3a4959; --wash: #172334; --ink: #bacbab; --accent-wash: #402f29; --accent-ink: #f4aa87; }
	@media (max-width: 800px) {
		.toolkit-grid { gap: 14px; }
		.tile { padding: 18px; }
		.hint { display: none; }
		.quickstarts, .agent-pages { grid-column: span 12; }
		.quickstarts { grid-row: auto; padding-bottom: 0; height: 457px; }
		.navigation, .reference { height: 226px; }
		.cookbooks { height: 287px; }
		.agent-pages { height: 292px; }
		.skills, .prompts { height: 236px; }
		.wizards { height: 243px; }
		.navigation, .reference, .cookbooks, .skills, .prompts, .wizards { grid-column: span 6; }
		.quick-art { margin-inline: -18px; }
		.agent-art { max-width: 590px; margin-inline: auto; }
	}
	@media (max-width: 480px) {
		.tile { grid-column: span 12; padding: 21px; }
		.quickstarts { padding-bottom: 0; height: 460px; }
		.navigation { height: 228px; }
		.reference { height: 197px; }
		.cookbooks, .agent-pages { height: 287px; }
		.skills { height: 228px; }
		.prompts { height: 238px; }
		.wizards { height: 253px; }
		.tile-heading { margin-bottom: 18px; }
		.hint { display: inline; font-size: 8px; }
		.quick-art { margin-inline: -21px; padding-inline: 20px; height: calc(100% - 40px); }
		.terminal-lines { padding: 15px 12px; }
		.terminal-lines p { font-size: 9px; gap: 9px; }
		.start-label { font-size: 7px; letter-spacing: .6px; }
		.art-caption { font-size: 8px; }
		.api-art { min-height: 113px; }
		.request-flow { margin: 8px 0 3px; }
		.response { padding-block: 7px; }
		.recipe-art { height: 164px; max-width: 280px; margin-inline: auto; }
		.agent-art { padding: 0; gap: 8px; min-height: 203px; }
		.document-paper { padding: 11px 9px; min-height: 184px; width: 43%; }
		.document-paper > strong { font-size: 17px; }
		.doc-address { font-size: 6px; gap: 3px; }
		.markdown { font-size: 6px; }
		.conversion button { width: 27px; height: 27px; }
		.conversion button svg { width: 13px; height: 13px; }
		.paper-tag { font-size: 5px; left: 9px; letter-spacing: 0; }
		.mini-code { font-size: 7px; padding: 7px 4px; }
		.markdown-placeholder small { font-size: 8px; }
		.skill-art { min-height: 113px; }
		.skill-file { padding: 10px 14px; }
		.skill-wires { height: 22px; margin-top: 14px; }
		.skill-wires::before { top: -15px; height: 14px; }
		.skill-wires i { height: 17px; }
		.skill-capabilities { gap: 5px; }
		.skill-capabilities svg { width: 25px; height: 25px; }
		.prompt-art { min-height: 123px; }
		.prompt-art p { font-size: 19px; }
		.wizard-art { min-height: 138px; }
	}
	@media (max-width: 360px) { .agent-pages { height: 308px; } .prompts { height: 255px; } }
	@media (prefers-reduced-motion: reduce) { .terminal-lines p, .chevron { transition: none; } }
</style>
