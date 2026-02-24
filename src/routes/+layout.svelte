<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<nav class="bg-red-600 text-white p-4">
    <div>
        <h1 class="text-3xl mb-4">The Met Inventory Pages</h1>
        <div class="flex gap-6 ml-6">
            <a href="/" class="font-bold text-white">Home</a>
            <a href="/wheat-field" class="font-bold text-white">Wheat Field with Cypresses</a>
            <a href="/washington" class="font-bold text-white">Washington Crossing the Delaware</a>
        </div>
    </div>
</nav>
{@render children()}
