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

export interface Genre {
    id: number;
    name: string;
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

export async function getGenres(): Promise<Genre[]> {
    const { data, error } = await supabase
        .from('genres')
        .select('id, name')
        .order('name');

    if (error) {
        console.error('Error fetching genres:', error.message);
        return [];
    }

    return (data ?? []) as Genre[];
}

export async function getMoviesByGenre(genreId: number): Promise<Movie[]> {
    // Gunakan inner join untuk memfilter film berdasarkan genre
    const { data, error } = await supabase
        .from('movies')
        .select('id, title, overview, poster_url, backdrop_url, release_date, imdb_rating, vote_count, runtime_minutes, status, movie_genres!inner(genre_id)')
        .eq('movie_genres.genre_id', genreId)
        .order('imdb_rating', { ascending: false });

    if (error) {
        console.error(`Error fetching movies for genre ${genreId}:`, error.message);
        return [];
    }

    return (data ?? []) as Movie[];
}
