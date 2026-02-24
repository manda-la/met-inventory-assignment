<script>
    const { data } = $props();
    import ArtworkDetail from '$lib/components/artwork-detail.svelte';
</script>
<div class="container mt-4 space-y-2">
    <ArtworkDetail {data} />
</div>