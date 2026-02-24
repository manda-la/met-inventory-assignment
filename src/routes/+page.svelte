<script lang="ts">
    import { Button } from "$lib/components/ui/button";
  	import { Input } from "$lib/components/ui/input";
    let searchStatus = $state(false);
    let searchTerm = $state('');
	let objectIDs = $state<Array<number>>([]);
    
    async function search() {
        const response = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/search?q=${encodeURIComponent(searchTerm)}`);
        const data = await response.json();
        objectIDs = data.objectIDs?.slice(0, 10) || [];
        searchStatus = true;
    }
    
    async function getObjectData(id: number) {
        const response = await fetch(`https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`);
        return await response.json();
    }
</script>

<div class="flex justify-center my-4">
    <img src="https://cdn.sanity.io/images/cctd4ker/production/7c82dc04b9b7cd6fdc7050baac63f9a0fa1d0b58-3200x1800.jpg" 
            alt="The Metropolitan Museum of Art" 
            class="mx-auto mb-6 h-150 object-contain"/>
</div>

<main class="mx-auto max-w-2xl mt-2 p-6">
    <h1 class="text-2xl font-bold mb-4">Welcome to the Met Inventory Info Website</h1>
    <p class="mb-4">This website displays information on two artworks at the Metropolitan Museum of Art:</p>
    <ol class="list-decimal list-inside mb-4">
        <li><a href="/wheat-field">Wheat Field with Cypresses by Vincent van Gogh</a></li>
        <li><a href="/washington">Washington Crossing the Delaware by Emanuel Leutze</a></li>
    </ol>
    
    <p class="mb-8">You can learn about the artist, medium, dimensions, and location of the artworks, and check out more information about them on the official Met website. Enjoy the exploration!</p>
    
    <div class="mb-4">
        <div class="flex gap-2">
            <input 
                id="search"
                type="text" 
                bind:value={searchTerm}
                placeholder="Search for artworks by keyword (limit 10) ..."
                class="flex-1 px-3 py-2 border border-gray-300 rounded"
                onkeyup={(e) => e.key === 'Enter' && search()}
            />
            <button 
                onclick={search}
                class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
                Search
            </button>
        </div>
    </div>
    
    <section class="space-y-2">
		{#if objectIDs.length === 0 && searchStatus}
			<div class="text-center text-gray-500">
				No results found for "{searchTerm}". Try again.
			</div>
		{:else if objectIDs.length > 0}
			{#each objectIDs as id}
				{#await getObjectData(id)}
					<div class="p-2 border border-gray-200 rounded bg-gray-50">
						Loading...
					</div>
				{:then objectData}
					<div class="p-2 border border-gray-200 rounded hover:bg-gray-50">
						<a href={`/${id}`} class="text-blue-600 hover:underline block">
							{objectData.title || `Artwork #${id}`}
						</a>
					</div>
				{:catch error}
					<div class="p-2 border border-gray-200 rounded bg-red-50 text-red-600">
						Error loading artwork #{id}
					</div>
				{/await}
			{/each}
		{/if}
	</section>
</main>