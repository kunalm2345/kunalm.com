<script lang="ts">
	import me from '$lib/assets/me.jpeg';
	import { tagColors, type Tag } from '$lib/tags';

	const barColors = (['Research', 'Engineering', 'Content', 'Design', 'Marketing'] as Tag[]).map((tag) => tagColors[tag]);
</script>

<svelte:head>
	<title>Engineering · Kunal Mishra</title>
	<meta name="description" content="Kunal Mishra's engineering work across devtools, AI products, web apps, infrastructure, and systems research." />
</svelte:head>

<section class="hero-card" aria-labelledby="engg-title">
	<span class="polaroid rotate-6"><span class="postcard"><img src={me} alt="me, kunal" /></span></span>
	<div class="hero-surface">
		<div class="color-bar" aria-hidden="true">{#each barColors as color}<span style:background={color}></span>{/each}</div>
		<div class="hero-body">
			<div class="hero-name mb-6">
				<a href="/" class="home-link squiggle-link font-mono text-sm font-semibold uppercase tracking-wider"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" width="12" height="12" aria-hidden="true"><path fill-rule="evenodd" d="M14 8a.75.75 0 0 1-.75.75H4.56l3.22 3.22a.75.75 0 1 1-1.06 1.06l-4.5-4.5a.75.75 0 0 1 0-1.06l4.5-4.5a.75.75 0 0 1 1.06 1.06L4.56 7.25h8.69A.75.75 0 0 1 14 8Z" clip-rule="evenodd" /></svg>Kunal Mishra</a>
				<h1 id="engg-title" class="font-serif text-4xl sm:text-5xl md:text-6xl">Engineering</h1>
			</div>
			<div class="text-2xl">
				Hi! I'm Kunal. This is the engineering version of my work: devtools, AI products, web apps, infrastructure, and the systems research that sometimes escapes the lab.
				<br /><br />
				I like owning the whole path from data model and API to interface, deployment, analytics, billing, and distribution.
			</div>
		</div>
	</div>
</section>

<main class="engg-content" aria-label="Engineering work">
	<section>
		<h2>Current and recent work</h2>

		<h3><a href="https://dumbfound.app" target="_blank" rel="noopener noreferrer" class="squiggle-link">dumbfound</a></h3>
		<p>
			I built dumbfound as an opinionated, one-time AI visibility audit product backed by the Cloro API. You enter a domain, it maps the product, ICP, and competitors from the live site, generates real buyer prompts, then runs those prompts repeatedly across ChatGPT and Google AI Overview.
		</p>
		<p>
			The report turns raw AI answers into mention rate, average position, citation rate, share of voice, win rate, sentiment, competitor leaderboards, cited domains and pages, and the exact answers behind every number. It also generates grounded fix prompts that can be pasted into Claude Code, Cursor, or Devin, plus API and MCP access so agents can read the audit directly.
		</p>
		<p>
			Under the hood, I built the Next.js product end to end: project onboarding, audit ingestion, report generation, authentication, Neon-backed storage, credit accounting, Dodo Payments checkout and webhooks, shareable reports, email reports, schedules, analytics, and the MCP server.
		</p>

		<h3><a href="https://returnmd.dev" target="_blank" rel="noopener noreferrer" class="squiggle-link">returnmd</a></h3>
		<p>
			An SDK that identifies AI agents visiting your website, serves them markdown versions of the page, and shows you agent traffic. I built the request classification rules, markdown routing, hosted dashboard, API telemetry, authentication, database layer, and request analytics.
		</p>

		<h3><a href="https://github.com/kunalm2345/collision" target="_blank" rel="noopener noreferrer" class="squiggle-link">Collision</a></h3>
		<p>
			An open-source harness for AI install agents, like <code>npx @posthog/wizard</code>. It lets a product collision-install itself inside a customer's codebase on their own computer using their tokens, with security fences and OAuth PKCE support.
		</p>

		<h3>Manicule (YC P26)</h3>
		<p>
			I work on product engineering and technical marketing at Manicule. The common thread across both sides is making a technical product understandable, useful, and easy to adopt.
		</p>
	</section>

	<section>
		<h2>Engineering work I've done before</h2>
		<ul>
			<li><strong>Full stack at Buttondown:</strong> Built product features with Django and Vue.js for an email platform I had admired for years.</li>
			<li><strong>Socialscri.be:</strong> Designed and built a SaaS tool that let newsletter creators add social sign-up buttons to their websites without coding. It grew to a few thousand dollars in profits.</li>
			<li><strong>Twift.xyz:</strong> Built and designed the whole web app and DM engine for Twitter giveaway automation. It handled thousands of DMs while avoiding spam detection and grew to hundreds of users before Twitter API pricing made it impossible to continue.</li>
			<li><strong>Dump.ink:</strong> Built a minimal decentralized microblogging platform for Deta Space where anybody could create and host their own microblogs for free.</li>
			<li><strong>ServiceSetu:</strong> Built a jobs and announcements portal for a higher-education job portal that routinely gets 45k to 60k views a month.</li>
			<li><strong>Telescope webportal:</strong> Led a team building a web portal for SEDS Celestia's motorized telescope so anybody could request a live image of the night sky.</li>
		</ul>
	</section>

	<section>
		<h2>Systems, hardware, and applied research</h2>
		<ul>
			<li><strong>Indoor Positioning System:</strong> Building a WiFi-based high-precision indoor positioning system as a GPS alternative indoors, supported by gradCapital and BITS SIRE.</li>
			<li><strong>SLM inference on edge devices:</strong> Building an inference engine that uses underutilized Neural Processing Units on mobile devices for Small Language Model inference.</li>
			<li><strong>CSI-based activity recognition:</strong> Worked on training a model on WiFi CSI value plots to recognize what is happening between sender and receiver in a room.</li>
			<li><strong>Smart Space at DaSH Lab:</strong> Led a project using Raspberry Pis and cameras in a classroom to monitor student attention and help improve teaching pedagogy.</li>
			<li><strong>BioCompute research:</strong> Researched and wrote scripts for bacterial DNA data storage, a storage medium that can be thousands of times denser than current commercial storage technology.</li>
		</ul>
	</section>

	<section>
		<h2>What I'm good at</h2>
		<p>
			I'm strongest when the work sits between product and infrastructure: AI agents, devtools, web apps, APIs, scraping and automation, analytics, billing, authentication, deployment, and the small details that make a product feel finished.
		</p>
		<p>
			I also like technical marketing because the same skill applies in both places: understand the system properly, then explain or package it so the right person can use it.
		</p>
	</section>
</main>

<style>
	.hero-card {
		--pad: clamp(1.25rem, 4vw, 2rem);
		position: relative;
		width: min(100%, max(36rem, (min(100%, 77rem) - 3.5rem) * 7 / 12));
		margin: clamp(1.5rem, 4vw, 2.5rem) auto 3rem;
	}

	.hero-surface {
		background: var(--bg-card);
		border: 1px solid var(--border-color);
		border-radius: 0 0 0.5rem 0.5rem;
		filter: drop-shadow(0 1px 1.5px rgba(0, 0, 0, 0.1));
	}

	.color-bar {
		display: flex;
		height: 6px;
	}

	.color-bar span {
		flex: 1;
	}

	.hero-body {
		padding: calc(var(--pad) + 0.5rem) var(--pad) 2rem;
	}

	.home-link {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		margin-bottom: 0.5rem;
		color: #e76f51;
	}

	.polaroid {
		position: absolute;
		z-index: 15;
		top: 1.5rem;
		right: 1.25rem;
		box-shadow: 0 1px 4px rgba(0, 0, 0, 0.15);
	}

	.postcard {
		display: block;
		font-size: 8px;
		padding: 1em 1em 3.5em;
		background: #fff;
	}

	.postcard img {
		display: block;
		width: 12em;
		height: 12em;
		object-fit: cover;
	}

	.engg-content {
		width: min(100%, max(36rem, (min(100%, 77rem) - 3.5rem) * 7 / 12));
		margin: 0 auto;
		padding-bottom: 5rem;
	}

	.engg-content section {
		margin-bottom: 3rem;
	}

	.engg-content h2 {
		margin-bottom: 1rem;
		font-size: clamp(2rem, 5vw, 3rem);
		line-height: 1.1;
	}

	.engg-content h3 {
		margin: 2rem 0 0.75rem;
		font-size: clamp(1.5rem, 4vw, 2.25rem);
		line-height: 1.15;
	}

	.engg-content p,
	.engg-content li {
		font-size: clamp(1.125rem, 2.5vw, 1.375rem);
		line-height: 1.55;
	}

	.engg-content p {
		margin-bottom: 1rem;
	}

	.engg-content ul {
		padding-left: 1.5rem;
		list-style: disc;
	}

	.engg-content li {
		margin-bottom: 1rem;
		padding-left: 0.25rem;
	}

	.engg-content code {
		font-size: 0.9em;
	}

	@media (max-width: 767px) {
		.polaroid {
			top: 1.25rem;
			right: 1rem;
		}

		.postcard {
			font-size: 7px;
		}

		.hero-name {
			display: flex;
			flex-direction: column;
			justify-content: flex-end;
			min-height: 6.5rem;
			padding-right: 7rem;
		}

		.engg-content {
			width: 100%;
		}
	}

	@media (min-width: 768px) {
		.polaroid {
			top: 1.75rem;
			right: -1.25rem;
		}

		.hero-body {
			padding-right: calc(var(--pad) + 5.5rem);
		}
	}
</style>
