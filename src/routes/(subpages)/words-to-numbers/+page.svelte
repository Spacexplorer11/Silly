<script>
	import { change_word_to_number } from '#lib/word-to-number.ts';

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
<section class="@container mx-auto text-center">
	<h2>Rules:</h2>
	<ol class="mb-5">
		<li>You must use valid english</li>
		<li>You must use "and" if having a more complicated number (see below for examples)</li>
		<li>
			You may not do stuff like "one hundred and fifty thousand" as that will produce an unexpected
			result
		</li>
		<li>
			You may not use words bigger than "billion". "trillion", "quadrillion" etc will not work.
		</li>
		<li>You must use a "-" when connecting two digit numbers such as "seventy-four"</li>
		<li>You must have fun</li>
		<li>
			You must appreciate that this was hard, and it uses <i>no AI</i>, only simple
			<i>local pattern matching</i>
		</li>
	</ol>
	<h2>Examples: <br /></h2>
	<ul>
		<li>"One hundred" -> 100</li>
		<li>
			"Two hundred <span class="underline">and</span> sixty<span class="underline">-</span>four" ->
			264
		</li>
		<li>
			"Fifty billion five hundred million seven hundred thousand and sixty-three" -> 50,500,700,063
		</li>
	</ul>
</section>
