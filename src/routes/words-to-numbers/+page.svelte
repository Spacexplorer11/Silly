<script>
	import { change_word_to_number } from '#lib/word-to-number';

	let number_word = $state('zero');
	let number = $derived(change_word_to_number(number_word));
</script>

<header>
	<h1>Convert words to numbers!</h1>
</header>
<main class="mx-auto text-center">
	<label for="number_word_input">Enter your word here! <br /> </label>
	<input id="number_word_input" bind:value={number_word} />
	<p>{number !== null ? number : 'Calculating'}</p>
</main>
