import type { MetMuseumHolding } from '$lib';

export async function load({ fetch, params }) {
    const apiUrl = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${params.work}`;
    const response = await fetch(apiUrl);
    
    if (!response.ok) {
        throw new Error(`Failed to fetch artwork ${params.work}`);
    }
    
    const data: MetMuseumHolding = await response.json();
    return { data };
}