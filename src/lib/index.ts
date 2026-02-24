// place files you want to import through the `$lib` alias in this folder.
export type MetMuseumHolding ={
    objectID: number;
    title: string;
    medium: string;
    dimensions: string;
    artistDisplayName: string;
    artistDisplayBio: string;
    department: string;
    repository: string;
    isPublicDomain: boolean;
    primaryImage: string;
    objectURL: string;
}

export type SearchResponse = {
    total: number;
    objectIDs: Array<number>;
}
