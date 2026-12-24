<script>
	import { SquareChevronLeft } from '@lucide/svelte';
	import { goto } from '$app/navigation';
	let { children } = $props();
</script>

<nav>
	<button
		title="Go back"
		aria-label="Back button"
		onclick={() => {
			goto('/');
		}}
		class="mt-2 ml-2"
	>
		<SquareChevronLeft />
	</button>
</nav>
{@render children()}
