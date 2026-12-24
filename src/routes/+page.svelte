<script>
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';
	let hovering = $state(false);

	onMount(() => {
		let h1 = document.getElementById('h1');
		let h2 = document.getElementById('h2');
		let h3 = document.getElementById('h3');

		$effect(() => {
			if (hovering) {
				h1.innerText = 'Click to go to another page';
				h2.innerText = 'A page where you can convert words to numbers';
				h3.innerText = "As if you couldn't do that in your head already";
				h1.classList.add('animate-bounce');
			} else {
				h1.innerText = "Welcome to Akaalroop's Silly Land";
				h2.innerText = 'Here you can test out a bunch of random features I made for fun!';
				h3.innerText = "Here's all the stupid things you can try!";
				h1.classList.remove('animate-bounce');
			}
		});
	});
</script>

<svelte:head>
	<title>Silly - Home</title>
</svelte:head>
<header class="mx-15 min-h-30">
	<h1 id="h1">Welcome to Akaalroop's Silly Land</h1>
	<h2 id="h2">Here you can test out a bunch of random features I made for fun!</h2>
</header>

<nav class="mx-auto text-center">
	<h3 id="h3">Here's all the stupid things you can try!</h3>
	<button
		onclick={() => {
			goto('/words-to-numbers');
		}}
		class="rounded-2xl bg-blue-300 p-4 hover:transform-gpu hover:shadow-2xl"
		onmouseover={() => {
			hovering = true;
		}}
		onmouseleave={() => {
			hovering = false;
		}}
	>
		Words to Numbers
	</button>
</nav>
