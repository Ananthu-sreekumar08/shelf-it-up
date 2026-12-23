const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export async function Search(query) {
    const res = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    if (!res.ok) {
        throw new Error(`TMDB error: ${res.status} ${res.statusText}`);
    }
    const data = await res.json();
    return data.results;
}
export async function Popular(){
    const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`)
    if(!res.ok) console.log("failed");
    const data = await res.json();
    return data.results;
}