<script>
	import './layout.css';
	let { children } = $props();
</script>

<div id="bitcount-prop-single-font">
	{@render children()}
</div>

<style>
	#bitcount-prop-single-font {
		font-family: 'Bitcount Prop Single', system-ui;
		font-optical-sizing: auto;
		font-weight: 400;
		font-style: normal;
		font-variation-settings:
			'slnt' 0,
			'CRSV' 0.5,
			'ELSH' 0,
			'ELXP' 0;
	}
</style>
