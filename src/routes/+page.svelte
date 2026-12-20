<script>
	import { goto } from '$app/navigation';
</script>

<svelte:head>
	<title>Silly - Home</title>
</svelte:head>
<header class="mx-15">
	<h1>Welcome to Akaalroop's Silly Land</h1>
	<h2>Here you can test out a bunch of random features I made for fun!</h2>
</header>

<nav class="mx-auto text-center">
	<h3>Here's all the stupid things you can try!</h3>
	<button
		onclick={() => {
			goto('/words-to-numbers');
		}}
	>
		Words to Numbers
	</button>
</nav>
