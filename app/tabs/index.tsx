import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, FlatList, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { StyledText as Text } from '../../components/StyledText';
import { getMovies, Movie } from '../../services/movieService';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.85;

export default function HomeScreen() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        setLoading(true);
        const data = await getMovies();
        setMovies(data);
        setLoading(false);
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#ffffff" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.headerTitle}>Movlix</Text>
            {movies.length === 0 ? (
                <View style={styles.center}>
                    <Text style={{ color: '#fff' }}>Tidak ada film ditemukan.</Text>
                </View>
            ) : (
                <FlatList
                    data={movies}
                    horizontal
                    pagingEnabled={false}
                    showsHorizontalScrollIndicator={false}
                    snapToInterval={CARD_WIDTH + 20}
                    snapToAlignment="start"
                    decelerationRate="fast"
                    contentContainerStyle={styles.list}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.card}
                            activeOpacity={0.9}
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
                                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                                {item.imdb_rating && (
                                    <Text style={styles.rating}>⭐ {item.imdb_rating} / 10</Text>
                                )}
                                {item.overview && (
                                    <Text numberOfLines={3} style={styles.overview}>
                                        {item.overview}
                                    </Text>
                                )}

                                <View style={styles.watchButton}>
                                    <Ionicons name="play" size={18} color="#0f0f0f" />
                                    <Text style={styles.watchButtonText}>Watch now</Text>
                                </View>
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
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FF7F11',
        marginLeft: 20,
        marginBottom: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f0f0f'
    },
    list: {
        paddingLeft: 20,
        paddingRight: 20 - 20, // offset the last item's marginRight
        alignItems: 'center',
    },
    card: {
        width: CARD_WIDTH,
        backgroundColor: '#1a1a1a',
        marginRight: 20,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#333',
    },
    poster: {
        width: '100%',
        height: 380,
        resizeMode: 'cover',
        backgroundColor: '#222',
    },
    noImage: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    noImageText: {
        color: '#888',
        fontSize: 16,
    },
    info: {
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 6,
    },
    rating: {
        fontSize: 14,
        color: '#f39c12',
        marginBottom: 12,
        fontWeight: '600',
    },
    overview: {
        fontSize: 14,
        color: '#a1a1aa', // light zinc
        lineHeight: 20,
        marginBottom: 20,
    },
    watchButton: {
        backgroundColor: '#fff',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderRadius: 30,
    },
    watchButtonText: {
        color: '#0f0f0f',
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 8,
    }
});
