<script lang="ts">
	let quickStep = $state(0);
	let language = $state('TypeScript');
	let navQuery = $state('');
	let navPage = $state('Quickstart');
	let apiSent = $state(false);
	let cookbook = $state('Agents');
	let pageMode = $state('Human');
	let skill = $state('Build');
	let promptMode = $state('New project');
	let copied = $state(false);
	let copyFailed = $state(false);
	let wizardStep = $state(0);
	let framework = $state('SvelteKit');
	const navPages = ['Overview', 'Quickstart', 'API reference'];
	const quickSteps = ['Install', 'Connect', 'Build'];
	const prompt = $derived(promptMode === 'New project'
		? 'Read docs.example.com/quickstart. Set up a new project with the SDK and a working example.'
		: 'Read docs.example.com/quickstart. Inspect this repo, add the SDK, and follow its existing patterns.');
	async function copyPrompt() {
		try { await navigator.clipboard.writeText(prompt); copied = true; copyFailed = false; }
		catch { copyFailed = true; copied = false; }
	}
</script>

<div class="toolkit-grid">
	<article class="tile quickstarts">
		<div class="tile-heading"><h3>Quickstarts</h3><span class="hint">Try the steps</span></div>
		<div class="quick-window">
			<div class="window-top"><span class="window-dot"></span><span class="window-dot"></span><span class="window-dot"></span><span class="url-bone bone"></span></div>
			<div class="quick-body">
				<div class="mini-title bone"></div><div class="mini-subtitle bone"></div>
				<div class="quick-steps" aria-label="Quickstart preview steps">
					{#each quickSteps as step, i}<button type="button" class:chosen={quickStep === i} class:complete={quickStep > i} aria-pressed={quickStep === i} onclick={() => quickStep = i}><span>{quickStep > i ? '✓' : i + 1}</span>{step}</button>{/each}
				</div>
				<div class="editor">
					<div class="editor-tabs" aria-label="Quickstart language">
						{#each ['TypeScript', 'Python'] as lang}<button type="button" class:chosen={language === lang} aria-pressed={language === lang} onclick={() => language = lang}>{lang}</button>{/each}
					</div>
					<div class="code-skeleton" aria-hidden="true">
						{#each [0, 1, 2, 3, 4] as row}<div><small>{row + 1}</small><i class:accent={row === quickStep} style:width={`${28 + ((row * 13 + quickStep * 17 + (language === 'Python' ? 19 : 0)) % 48)}%`}></i>{#if row % 2 === 0}<b></b>{/if}</div>{/each}
					</div>
				</div>
				<div class="quick-bottom"><span class="ready-dot"></span><span aria-live="polite">{quickStep === 2 ? 'Ready to build.' : `${quickSteps[quickStep]}. One step at a time.`}</span><button type="button" onclick={() => quickStep = (quickStep + 1) % 3}>{quickStep === 2 ? 'Start over' : 'Next step'} <span aria-hidden="true">↗</span></button></div>
			</div>
		</div>
	</article>

	<article class="tile navigation">
		<div class="tile-heading"><h3>Navigation</h3><span class="hint">Find your way</span></div>
		<div class="nav-demo">
			<div class="nav-list">
				<label class="search-label"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8" cy="8" r="5"></circle><path d="m12 12 5 5"></path></svg><input aria-label="Search the navigation preview" placeholder="Find a page" bind:value={navQuery} /></label>
				{#each navPages.filter(p => p.toLowerCase().includes(navQuery.toLowerCase())) as page}<button type="button" class:chosen={navPage === page} aria-pressed={navPage === page} onclick={() => navPage = page}><span class="page-icon"></span>{page}<span class="nav-arrow" aria-hidden="true">›</span></button>{:else}<span class="empty-result">No pages found</span>{/each}
			</div>
			<div class="nav-page" aria-live="polite"><span>{navPage}</span><i class="bone"></i><i class="bone"></i><i class="bone short"></i><div class="tiny-panel" class:api={navPage === 'API reference'}>{#each [0, 1, 2] as n}<i class="bone" style:width={`${45 + n * 14}%`}></i>{/each}</div></div>
		</div>
	</article>

	<article class="tile reference">
		<div class="tile-heading"><h3>API reference</h3><span class="hint">Try a request</span></div>
		<div class="api-demo"><div class="endpoint"><span>POST</span><code>/v1/example</code><span class="example-label">DEMO</span></div><div class="request-lines" aria-hidden="true"><i class="bone"></i><i class="bone short"></i></div><div class="api-bottom"><span class="api-status" class:success={apiSent} aria-live="polite">{apiSent ? '✓ 200 OK' : 'Ready when you are'}</span><button type="button" class="small-button" onclick={() => apiSent = !apiSent}>{apiSent ? 'Reset' : 'Run example'}<span aria-hidden="true">{apiSent ? '↺' : '↗'}</span></button></div>{#if apiSent}<div class="api-response"><code>{'{ "status": "success" }'}</code></div>{/if}</div>
	</article>

	<article class="tile cookbooks">
		<div class="tile-heading"><h3>Cookbooks</h3></div>
		<div class="pill-group" aria-label="Cookbook category">{#each ['Agents', 'Integrations'] as category}<button type="button" class:chosen={cookbook === category} aria-pressed={cookbook === category} onclick={() => cookbook = category}>{category}</button>{/each}</div>
		<div class="recipe-stack" aria-live="polite"><div class="recipe back"></div><div class="recipe front"><span class="recipe-symbol" aria-hidden="true">{cookbook === 'Agents' ? '✳' : '⌘'}</span><span>{cookbook === 'Agents' ? 'Your first agent' : 'Connect your stack'}</span><i class="bone"></i><i class="bone short"></i><span class="recipe-count">{cookbook === 'Agents' ? '01 / 03' : '01 / 05'}</span></div></div>
	</article>

	<article class="tile agent-pages">
		<div class="tile-heading"><h3>Agent-readable pages</h3><span class="hint">Same docs. Two readers.</span></div>
		<div class="reader-demo">
			<div class="reader-switch" aria-label="Documentation view">{#each ['Human', 'Agent'] as mode}<button type="button" class:chosen={pageMode === mode} aria-pressed={pageMode === mode} onclick={() => pageMode = mode}><span aria-hidden="true">{mode === 'Human' ? '◉' : '⌘'}</span>{mode}</button>{/each}</div>
			<div class="reader-page" class:markdown={pageMode === 'Agent'} aria-live="polite"><span class="reader-filename">{pageMode === 'Agent' ? 'quickstart.md' : 'Quickstart'}</span>{#if pageMode === 'Agent'}<code># Quickstart</code><i class="bone"></i><code>## Installation</code><i class="bone short"></i><code>## First request</code><i class="bone"></i>{:else}<div class="reader-heading bone"></div><i class="bone"></i><i class="bone short"></i><div class="reader-boxes"><span><i class="bone"></i><i class="bone"></i></span><span><i class="bone"></i><i class="bone"></i></span></div>{/if}</div>
		</div>
	</article>

	<article class="tile skills">
		<div class="tile-heading"><h3>Skills</h3><span class="hint">Pick a capability</span></div>
		<div class="skill-map"><div class="skill-hub" aria-hidden="true">✳</div><div class="skill-branches" aria-hidden="true"><i></i><i class="active" style:left={`${['Search', 'Build', 'Verify'].indexOf(skill) * 33.333 + 16.666}%`}></i></div><div class="skill-nodes">{#each ['Search', 'Build', 'Verify'] as item}<button type="button" class:chosen={skill === item} aria-pressed={skill === item} onclick={() => skill = item}><span class="node-square" aria-hidden="true">{item === 'Search' ? '⌕' : item === 'Build' ? '⌘' : '✓'}</span>{item}</button>{/each}</div></div>
	</article>

	<article class="tile prompts">
		<div class="tile-heading"><h3>Setup prompts</h3></div>
		<div class="prompt-modes" aria-label="Setup prompt context">{#each ['New project', 'Existing repo'] as mode}<button type="button" class:chosen={promptMode === mode} aria-pressed={promptMode === mode} onclick={() => { promptMode = mode; copied = false; copyFailed = false; }}>{mode}</button>{/each}</div>
		<div class="prompt-note"><span class="prompt-cursor" aria-hidden="true">›</span><p>{prompt}</p></div><button type="button" class="copy-button" onclick={copyPrompt}>{copied ? '✓ Copied' : 'Copy prompt'}<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="6" width="9" height="11" rx="1.5"></rect><path d="M4 13V4a1 1 0 0 1 1-1h7"></path></svg></button><span class="sr-only" role="status">{copied ? 'Example setup prompt copied to clipboard.' : copyFailed ? 'Could not access clipboard. Select the prompt text to copy it.' : ''}</span>
	</article>

	<article class="tile wizards">
		<div class="tile-heading"><h3>Installation wizards</h3></div>
		<div class="wizard-progress" aria-label="Installation preview steps">{#each ['Framework', 'Install', 'Done'] as step, i}<button type="button" class:chosen={wizardStep === i} class:complete={wizardStep > i} aria-label={step} aria-pressed={wizardStep === i} onclick={() => wizardStep = i}>{wizardStep > i ? '✓' : i + 1}</button>{/each}</div>
		<div class="wizard-content" aria-live="polite">{#if wizardStep === 0}<span>Choose your framework</span><div class="frameworks">{#each ['Next.js', 'SvelteKit'] as item}<button type="button" class:chosen={framework === item} aria-pressed={framework === item} onclick={() => framework = item}>{item}</button>{/each}</div>{:else if wizardStep === 1}<span>Install for {framework}</span><div class="install-line"><code>npm install your-sdk</code></div>{:else}<span class="wizard-check">✓</span><span>You’re ready to build.</span>{/if}</div>
		<button type="button" class="wizard-next" onclick={() => wizardStep = (wizardStep + 1) % 3}>{wizardStep === 2 ? 'Start again' : 'Continue'}<span aria-hidden="true">{wizardStep === 2 ? '↺' : '→'}</span></button>
	</article>
</div>

<style>
	.toolkit-grid { --bone: #dfe2da; --wash: #f7f8f3; --ink: #53604e; --accent-wash: #f5ece5; --accent-ink: #a34325; display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 18px; text-align: left; }
	.tile { min-width: 0; overflow: hidden; border: 1px solid var(--border-color); border-radius: 12px; padding: 23px; background: var(--bg-card); box-shadow: inset 0 2px 5px #00000002, 0 3px 8px #00000002; }
	.tile-heading { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 22px; }
	h3 { margin: 0; font: 550 16px/1.35 'Inter', sans-serif; letter-spacing: -.4px; color: var(--text-primary); }
	.hint { font-size: 10px; color: var(--text-secondary); }
	button, input { font: inherit; }
	button { cursor: pointer; color: var(--text-secondary); }
	button:hover { color: var(--text-primary); }
	:is(button, input):focus-visible { outline: 2px solid var(--accent-color); outline-offset: 3px; }
	.bone { display: block; height: 5px; border-radius: 3px; background: var(--bone); }
	.short { width: 62%; }
	.quickstarts { grid-column: span 7; grid-row: span 2; padding-bottom: 0; }
	.navigation, .reference { grid-column: span 5; }
	.cookbooks, .skills, .prompts, .wizards { grid-column: span 4; }
	.agent-pages { grid-column: span 8; }
	.quick-window { margin-top: 28px; border: 1px solid var(--border-color); border-radius: 9px 9px 0 0; background: var(--wash); box-shadow: 0 8px 24px #00000005; overflow: hidden; }
	.window-top { display: flex; align-items: center; gap: 4px; padding: 12px; border-bottom: 1px solid var(--border-color); }
	.window-dot { width: 5px; height: 5px; border: 1px solid #c7cdc0; border-radius: 50%; }
	.url-bone { width: 34%; height: 4px; margin: 0 auto; transform: translateX(-12px); }
	.quick-body { padding: 27px 25px 0; }
	.mini-title { height: 13px; width: 43%; background: #c8d0c0; }
	.mini-subtitle { margin-top: 12px; width: 76%; }
	.quick-steps { display: flex; gap: 12px; justify-content: space-between; padding: 26px 0 20px; }
	.quick-steps button { display: flex; align-items: center; gap: 7px; font-size: 11px; min-height: 32px; }
	.quick-steps button > span { display: grid; place-items: center; width: 23px; height: 23px; border: 1px solid var(--bone); border-radius: 50%; background: var(--bg-card); font-size: 10px; }
	.quick-steps .chosen { color: var(--accent-ink); }
	.quick-steps .chosen > span { background: var(--accent-wash); border-color: #d7b19d; }
	.quick-steps .complete > span { color: var(--ink); background: #e8ede2; }
	.editor { border: 1px solid var(--border-color); border-radius: 7px; overflow: hidden; background: var(--bg-card); }
	.editor-tabs { display: flex; padding: 0 16px; gap: 21px; border-bottom: 1px solid var(--border-color); }
	.editor-tabs button { padding: 10px 0; border-bottom: 2px solid transparent; font-size: 10px; }
	.editor-tabs .chosen { color: var(--text-primary); border-color: var(--accent-color); }
	.code-skeleton { display: grid; gap: 13px; padding: 21px 17px 25px; }
	.code-skeleton > div { display: flex; align-items: center; gap: 13px; height: 5px; }
	.code-skeleton small { width: 5px; color: var(--text-muted); font: 8px monospace; }
	.code-skeleton i { display: block; height: 5px; background: var(--bone); border-radius: 2px; transition: width .25s; }
	.code-skeleton i.accent { background: #b4c5a8; }
	.code-skeleton b { width: 12%; height: 5px; background: #c9b4a4; border-radius: 2px; }
	.quick-bottom { display: flex; align-items: center; gap: 5px; padding: 20px 0; font-size: 9px; }
	.ready-dot { width: 4px; height: 4px; background: #8b9d7c; border-radius: 50%; }
	.quick-bottom > span:not(.ready-dot) { color: var(--text-secondary); }
	.quick-bottom button { margin-left: auto; color: var(--accent-ink); min-height: 30px; }
	.quick-bottom button span { margin-left: 5px; }
	.nav-demo { display: grid; grid-template-columns: 1.1fr 1fr; min-height: 139px; border: 1px solid var(--border-color); border-radius: 7px; overflow: hidden; }
	.nav-list { padding: 9px; border-right: 1px solid var(--border-color); background: var(--wash); }
	.search-label { display: flex; align-items: center; gap: 5px; padding: 4px 5px; border: 1px solid var(--border-color); border-radius: 4px; background: var(--bg-card); margin-bottom: 7px; }
	.search-label svg { width: 10px; height: 10px; fill: none; stroke: var(--text-secondary); stroke-width: 1.4; flex-shrink: 0; }
	.search-label input { width: 100%; padding: 3px 0; min-width: 0; border: 0; background: transparent; color: var(--text-primary); font-size: 9px; border-radius: 2px; }
	.nav-list > button { display: flex; align-items: center; gap: 6px; padding: 7px 5px; width: 100%; border-radius: 3px; font-size: 9px; text-align: left; white-space: nowrap; }
	.nav-list > button.chosen { color: var(--ink); background: #e9eee2; }
	.page-icon { width: 6px; height: 8px; border: 1px solid currentColor; border-radius: 1px; opacity: .6; }
	.nav-arrow { margin-left: auto; }
	.empty-result { display: block; padding-top: 12px; font-size: 10px; color: var(--text-secondary); }
	.nav-page { min-width: 0; padding: 20px 15px; }
	.nav-page > span { display: block; margin-bottom: 13px; font-size: 10px; font-weight: 600; }
	.nav-page > i { margin-top: 6px; height: 3px; }
	.tiny-panel { margin-top: 12px; padding: 9px; border: 1px solid var(--border-color); border-radius: 3px; }
	.tiny-panel i { height: 3px; margin-top: 4px; }
	.tiny-panel.api { background: var(--wash); }
	.reference { padding-top: 21px; }
	.reference .tile-heading { margin-bottom: 16px; }
	.api-demo { padding: 13px; border: 1px solid var(--border-color); border-radius: 7px; }
	.endpoint { display: flex; align-items: center; gap: 9px; font-size: 10px; }
	.endpoint > span:first-child { font: 600 8px monospace; color: var(--ink); padding: 3px 5px; border-radius: 3px; background: #eaf0e4; }
	.endpoint code { color: var(--text-secondary); }
	.endpoint .example-label { margin-left: auto; font-size: 7px; letter-spacing: 1px; color: var(--text-secondary); }
	.request-lines { display: grid; gap: 7px; padding: 14px 0; }
	.request-lines .bone { height: 4px; width: 75%; }
	.request-lines .short { width: 50%; }
	.api-bottom { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
	.api-status { font: 8px monospace; color: var(--text-secondary); }
	.api-status.success { color: var(--ink); }
	.small-button { display: flex; align-items: center; gap: 9px; padding: 7px 9px; border: 1px solid var(--border-color); border-radius: 4px; font-size: 9px; }
	.small-button:hover { background: var(--wash); }
	.api-response { padding: 11px 0 0; color: var(--ink); font-size: 9px; }
	.pill-group { display: inline-flex; gap: 3px; padding: 3px; background: var(--wash); border-radius: 6px; }
	.pill-group button { padding: 6px 9px; font-size: 10px; border: 1px solid transparent; border-radius: 4px; }
	.pill-group .chosen { border-color: var(--border-color); background: var(--bg-card); color: var(--text-primary); box-shadow: 0 2px 3px #00000004; }
	.recipe-stack { position: relative; height: 148px; max-width: 230px; margin: 22px auto 0; }
	.recipe { position: absolute; border: 1px solid var(--border-color); border-radius: 6px; background: var(--bg-card); }
	.recipe.back { inset: 0 5px 12px 15px; transform: rotate(5deg); background: var(--wash); }
	.recipe.front { inset: 0 14px 8px 0; transform: rotate(-3deg); padding: 15px; }
	.recipe-symbol { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 5px; background: #eaf0e4; color: var(--ink); font-size: 18px; margin-bottom: 10px; }
	.recipe.front > span:not(.recipe-symbol):not(.recipe-count) { font-size: 11px; }
	.recipe.front .bone { margin-top: 8px; height: 3px; }
	.recipe-count { display: block; margin-top: 12px; font: 7px monospace; color: var(--text-secondary); }
	.reader-demo { display: flex; gap: 30px; align-items: center; height: 210px; padding: 0 15px; }
	.reader-switch { display: grid; gap: 9px; min-width: 100px; }
	.reader-switch button { display: flex; align-items: center; gap: 10px; border: 1px solid transparent; padding: 12px; border-radius: 6px; font-size: 11px; }
	.reader-switch .chosen { background: var(--wash); border-color: var(--border-color); color: var(--text-primary); }
	.reader-switch button span { font-size: 16px; }
	.reader-page { flex: 1; min-width: 0; padding: 20px; min-height: 183px; border: 1px solid var(--border-color); border-radius: 7px; box-shadow: 0 6px 15px #00000003; }
	.reader-filename { display: block; margin-bottom: 14px; color: var(--text-secondary); font: 9px monospace; }
	.reader-heading { height: 10px; width: 55%; margin-bottom: 15px; background: #c8d0c0; }
	.reader-page > i { height: 4px; margin-top: 8px; }
	.reader-page code { display: block; margin-top: 10px; color: var(--ink); font-size: 10px; }
	.reader-page.markdown { background: var(--wash); }
	.reader-page.markdown > i { margin-top: 6px; height: 3px; }
	.reader-boxes { display: flex; gap: 10px; margin-top: 16px; }
	.reader-boxes > span { flex: 1; display: block; padding: 11px; border: 1px solid var(--border-color); border-radius: 3px; }
	.reader-boxes i { height: 3px; margin-top: 6px; }
	.skill-map { max-width: 260px; margin: 24px auto 0; }
	.skill-hub { display: grid; place-items: center; width: 43px; height: 43px; margin: 0 auto; border: 1px solid var(--border-color); border-radius: 10px; color: var(--accent-ink); font-size: 28px; box-shadow: 0 3px 6px #00000003; }
	.skill-branches { position: relative; height: 35px; margin: 0 14%; }
	.skill-branches::before { content: ''; position: absolute; width: 1px; top: 0; bottom: 17px; left: 50%; background: var(--bone); }
	.skill-branches > i:first-child { position: absolute; top: 17px; left: 3%; right: 3%; height: 18px; border: 1px solid var(--bone); border-bottom: none; border-radius: 6px 6px 0 0; }
	.skill-branches .active { position: absolute; bottom: 0; width: 2px; height: 18px; background: var(--accent-color); transition: left .2s; }
	.skill-nodes { display: flex; justify-content: space-between; }
	.skill-nodes button { display: grid; place-items: center; gap: 8px; padding: 0 3px 8px; font-size: 10px; }
	.node-square { display: grid; place-items: center; width: 38px; height: 35px; background: var(--wash); border: 1px solid var(--border-color); border-radius: 7px; font-size: 20px; }
	.skill-nodes .chosen { color: var(--accent-ink); }
	.skill-nodes .chosen .node-square { background: var(--accent-wash); border-color: #d7b19d; }
	.prompt-modes { display: flex; gap: 16px; }
	.prompt-modes button { padding-bottom: 7px; border-bottom: 1px solid transparent; font-size: 9px; }
	.prompt-modes .chosen { color: var(--text-primary); border-color: var(--accent-color); }
	.prompt-note { display: flex; gap: 8px; margin-top: 15px; padding: 13px; border: 1px solid var(--border-color); border-radius: 5px; background: var(--wash); }
	.prompt-cursor { color: var(--accent-ink); font: 17px monospace; }
	.prompt-note p { margin: 0; font: 10px/1.7 monospace; color: var(--text-secondary); }
	.copy-button { display: flex; align-items: center; gap: 7px; margin-top: 9px; margin-left: auto; min-height: 30px; font-size: 10px; }
	.copy-button svg { width: 12px; height: 12px; stroke: currentColor; fill: none; }
	.wizard-progress { display: flex; justify-content: space-between; position: relative; margin: 2px 6px 0; }
	.wizard-progress::before { content: ''; position: absolute; top: 12px; left: 15px; right: 15px; height: 1px; background: var(--bone); }
	.wizard-progress button { z-index: 1; position: relative; width: 25px; height: 25px; border: 1px solid var(--border-color); border-radius: 50%; background: var(--bg-card); font-size: 9px; }
	.wizard-progress .chosen { background: var(--accent-wash); color: var(--accent-ink); border-color: #d7b19d; }
	.wizard-progress .complete { background: var(--wash); color: var(--ink); }
	.wizard-content { display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 12px; min-height: 107px; font-size: 11px; }
	.frameworks { display: flex; gap: 8px; }
	.frameworks button { padding: 8px 12px; border: 1px solid var(--border-color); border-radius: 5px; font-size: 10px; }
	.frameworks .chosen { border-color: #97a58b; color: var(--ink); background: var(--wash); }
	.install-line { padding: 10px; background: var(--wash); border: 1px solid var(--border-color); border-radius: 5px; font-size: 10px; }
	.wizard-check { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 50%; color: var(--ink); background: var(--wash); font-size: 15px; }
	.wizard-next { display: flex; align-items: center; justify-content: space-between; width: 100%; border-top: 1px solid var(--border-color); padding-top: 13px; font-size: 10px; color: var(--accent-ink); }
	.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
	:global(html.dark) .toolkit-grid { --bone: #3a4959; --wash: #172334; --ink: #bacbab; --accent-wash: #402f29; --accent-ink: #f4aa87; }
	:global(html.dark) :is(.mini-title, .reader-heading) { background: #56664c; }
	:global(html.dark) :is(.quick-steps .complete > span, .nav-list > button.chosen, .endpoint > span:first-child, .recipe-symbol) { background: #2c3c2c; }
	:global(html.dark) .code-skeleton i.accent { background: #738966; }
	:global(html.dark) .code-skeleton b { background: #8f7664; }
	@media (max-width: 800px) {
		.toolkit-grid { gap: 14px; }
		.tile { padding: 18px; }
		.hint { display: none; }
		.quickstarts, .agent-pages { grid-column: span 12; }
		.quickstarts { grid-row: auto; padding-bottom: 0; }
		.navigation, .reference, .cookbooks, .skills, .prompts, .wizards { grid-column: span 6; }
		.quick-window { max-width: 520px; margin: 0 auto; }
		.quick-body { padding: 22px 25px 0; }
		.quickstarts .tile-heading { margin-bottom: 20px; }
	}
	@media (max-width: 480px) {
		.toolkit-grid { gap: 14px; }
		.tile { grid-column: span 12; padding: 21px; }
		.quickstarts { padding-bottom: 0; }
		.tile-heading { margin-bottom: 18px; }
		.hint { display: inline; }
		.quick-body { padding: 22px 16px 0; }
		.quick-steps { gap: 8px; }
		.quick-steps button { gap: 5px; font-size: 10px; }
		.quick-bottom { font-size: 8px; }
		.reader-demo { padding: 0; gap: 16px; height: 203px; }
		.reader-switch { min-width: 75px; }
		.reader-switch button { padding: 10px 8px; gap: 6px; font-size: 10px; }
		.reader-page { padding: 15px; }
		.reader-page code { font-size: 8px; }
		.recipe-stack { height: 146px; }
		.skill-map { margin-top: 10px; }
		.skill-nodes button { min-width: 60px; }
		.wizard-content { min-height: 115px; }
	}
	@media (prefers-reduced-motion: reduce) { .code-skeleton i, .skill-branches .active { transition: none; } }
</style>
