import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { StyledText as Text } from "../../components/StyledText";
import { Genre, getGenres, getMovies, getMoviesByGenre, Movie } from "../../services/movieService";

export default function GenreScreen() {
    const [genres, setGenres] = useState<Genre[]>([]);
    const [selectedGenreId, setSelectedGenreId] = useState<number | null>(null);
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loadingMovies, setLoadingMovies] = useState(true);

    useEffect(() => {
        const fetchInitialData = async () => {
            const genresData = await getGenres();
            setGenres(genresData);

            // Load all movies initially
            await fetchMovies(null);
        };
        fetchInitialData();
    }, []);

    const fetchMovies = async (genreId: number | null) => {
        setLoadingMovies(true);
        setSelectedGenreId(genreId);

        let moviesData: Movie[] = [];
        if (genreId === null) {
            moviesData = await getMovies();
        } else {
            moviesData = await getMoviesByGenre(genreId);
        }

        setMovies(moviesData);
        setLoadingMovies(false);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Genre</Text>

            <View style={styles.genreListWrapper}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.genreList}>
                    <TouchableOpacity
                        style={[
                            styles.genreBadge,
                            selectedGenreId === null && styles.genreBadgeActive
                        ]}
                        onPress={() => fetchMovies(null)}
                    >
                        <Text style={[
                            styles.genreText,
                            selectedGenreId === null && styles.genreTextActive
                        ]}>Semua</Text>
                    </TouchableOpacity>

                    {genres.map(genre => (
                        <TouchableOpacity
                            key={genre.id}
                            style={[
                                styles.genreBadge,
                                selectedGenreId === genre.id && styles.genreBadgeActive
                            ]}
                            onPress={() => fetchMovies(genre.id)}
                        >
                            <Text style={[
                                styles.genreText,
                                selectedGenreId === genre.id && styles.genreTextActive
                            ]}>{genre.name}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {loadingMovies ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#FF7F11" />
                </View>
            ) : (
                <FlatList
                    data={movies}
                    keyExtractor={(item) => String(item.id)}
                    contentContainerStyle={styles.movieList}
                    numColumns={2}
                    columnWrapperStyle={styles.columnWrapper}
                    ListEmptyComponent={
                        <View style={styles.center}>
                            <Text style={styles.emptyText}>Tidak ada film di genre ini.</Text>
                        </View>
                    }
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.card}
                            activeOpacity={0.8}
                            onPress={() => router.push(`/movie/${item.id}`)}
                        >
                            {item.poster_url ? (
                                <Image source={{ uri: item.poster_url }} style={styles.poster} />
                            ) : (
                                <View style={[styles.poster, styles.noImage]}>
                                    <Text style={styles.noImageText}>No Image</Text>
                                </View>
                            )}
                            <View style={styles.info}>
                                <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                                {item.imdb_rating && (
                                    <Text style={styles.rating}>⭐ {item.imdb_rating} / 10</Text>
                                )}
                            </View>
                        </TouchableOpacity>
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f0f',
        paddingTop: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FF7F11',
        marginLeft: 20,
        marginBottom: 16,
    },
    genreListWrapper: {
        marginBottom: 16,
    },
    genreList: {
        paddingHorizontal: 16,
        gap: 8,
    },
    genreBadge: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#1E1E1E',
        borderWidth: 1,
        borderColor: '#333',
    },
    genreBadgeActive: {
        backgroundColor: '#FF7F11',
        borderColor: '#FF7F11',
    },
    genreText: {
        color: '#CCC',
        fontSize: 14,
        fontWeight: '500',
    },
    genreTextActive: {
        color: '#FFF',
        fontWeight: 'bold',
    },
    movieList: {
        paddingHorizontal: 16,
        paddingBottom: 100, // accommodate bottom tab
    },
    columnWrapper: {
        justifyContent: 'space-between',
    },
    card: {
        width: '48%',
        backgroundColor: '#1a1a1a',
        marginBottom: 16,
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#333',
    },
    poster: {
        width: '100%',
        aspectRatio: 2 / 3,
        backgroundColor: '#222',
        resizeMode: 'cover',
    },
    noImage: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    noImageText: {
        color: '#888',
        fontSize: 12,
    },
    info: {
        padding: 10,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    rating: {
        fontSize: 12,
        color: '#f39c12',
    },
    emptyText: {
        color: '#888',
        fontSize: 14,
        marginTop: 40,
    }
});