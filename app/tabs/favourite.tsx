import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, View } from 'react-native';
import { StyledText as Text } from '../../components/StyledText';
import { getMovies, Movie } from '../../services/movieService';

export default function FavouriteScreen() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadMovies();
    }, []);

    const loadMovies = async () => {
        setLoading(true);
        const data = await getMovies();
        setMovies(data);
        setLoading(false);
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#0000ff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Favourite</Text>
            <FlatList
                data={movies}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.movieCard}>
                        <Image
                            source={{ uri: item.poster_url }}
                            style={styles.poster}
                        />
                        <View style={styles.info}>
                            <Text style={styles.title}>{item.title}</Text>
                            <Text style={styles.rating}>
                                IMDB: {item.imdb_rating}
                            </Text>
                        </View>
                    </View>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0f0f0f' },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FF7F11',
        marginLeft: 20,
        marginBottom: 16,
        marginTop: 16,
    },
    movieCard: {
        flexDirection: 'row',
        margin: 8,
        backgroundColor: '#1e293b',
        borderRadius: 8,
        overflow: 'hidden',
    },
    poster: {
        width: 80,
        height: 120,
        resizeMode: 'cover',
    },
    info: {
        flex: 1,
        padding: 12,
        justifyContent: 'center',
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    rating: {
        fontSize: 14,
        color: '#94a3b8',
    },
});