<script lang="ts">
    import type { MetMuseumHolding } from '$lib';
    
    let { data } = $props();
    
    // I had AI help me with this because I kept getting an error message on my dynamic routes that said it couldn't read the properties
    let artworkData = data.data || data;
    
    let pdImageUrl = "http://i.creativecommons.org/p/mark/1.0/88x31.png";
</script>

<div style="max-width: 800px; margin: 0 auto; padding: 10px;">
    <h1 style="font-size: 2rem; margin-bottom: 30px;">{artworkData.title}</h1>
    <div style="max-width: 600px; margin: 0;">
        <p style="margin: 10px 0;">Medium: {artworkData.medium}</p>
        <p style="margin: 10px 0;">Dimensions: {artworkData.dimensions}</p>
        <p style="margin: 10px 0;">Artist Name: {artworkData.artistDisplayName}</p>
        <p style="margin: 10px 0;">Artist Bio: {artworkData.artistDisplayBio}</p>
        <p style="margin: 10px 0;">Department: {artworkData.department}</p>
        <p style="margin: 10px 0;">Repository: {artworkData.repository}</p>
        
        {#if artworkData.isPublicDomain}
            <div style="display: flex; gap: 10px; margin: 20px 0;">
                <span>Public Domain:</span>
                <img src={pdImageUrl} alt="Public Domain" style="width: 88px; height: 31px;" />
            </div>
        {/if}
    </div>
    
    {#if artworkData.primaryImage}
        <div style="text-align: center; margin-top: 30px;">
            <img src={artworkData.primaryImage} alt={artworkData.title} style="max-width: 100%;" />
            <div><a href={artworkData.objectURL} target="_blank" style="color: #2563eb;">View on the MET site</a></div>
        </div>
        {:else}
        <p>Image not available</p>
    {/if}
</div>