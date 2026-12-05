<script lang="ts">
	let { client }: { client: { name: string; logo: string; logoDark: string | null; logoWidth: number; brand: string } } = $props();
</script>

<span class="client-logo {client.brand}" style:width={`${client.logoWidth}px`}>
	<img src={client.logo} alt={client.name} class:light-only={!!client.logoDark} width={client.logoWidth} height="32" />
	{#if client.logoDark}<img class="dark-only" src={client.logoDark} alt={client.name} width={client.logoWidth} height="32" />{/if}
</span>

<style>
	.client-logo { display: inline-flex; max-width: 100%; height: 32px; align-items: center; justify-content: center; }
	img { display: block; width: 100%; max-height: 32px; object-fit: contain; }
	.dark-only { display: none; }
	.skyvern img { filter: grayscale(1) brightness(.2); }
	:global(html.dark) .light-only { display: none; }
	:global(html.dark) .dark-only { display: block; }
	:global(html.dark) :is(.agentmail, .xpander) img { filter: grayscale(1) invert(1); }
	:global(html.dark) .skyvern img { filter: grayscale(1); }
</style>
