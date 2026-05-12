import { supabase } from './supabase';

export interface Movie {
    id: number;
    title: string;
    overview?: string;
    poster_url?: string;
    backdrop_url?: string;
    release_date?: string;
    imdb_rating?: number;
    vote_count?: number;
    runtime_minutes?: number;
    status?: string;
}

export async function getMovies(): Promise<Movie[]> {
    const { data, error } = await supabase
        .from('movies')
        .select('id, title, overview, poster_url, backdrop_url, release_date, imdb_rating, vote_count, runtime_minutes, status')
        .order('imdb_rating', { ascending: false });

    if (error) {
        console.error('Error fetching movies:', error.message);
        return [];
    }

    return (data ?? []) as Movie[];
}

export async function getMovieById(id: string): Promise<Movie | null> {
    const { data, error } = await supabase
        .from('movies')
        .select('id, title, overview, poster_url, backdrop_url, release_date, imdb_rating, vote_count, runtime_minutes, status')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching movie:', error.message);
        return null;
    }

    return (data ?? null) as Movie | null;
}
