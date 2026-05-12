import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { StyledText as Text } from '../../components/StyledText';
import { getMovieById, Movie } from '../../services/movieService';

export default function MovieDetailScreen() {
    const { id } = useLocalSearchParams();
    const [movie, setMovie] = useState<Movie | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (id) {
            fetchMovie();
        }
    }, [id]);

    const fetchMovie = async () => {
        setLoading(true);
        const data = await getMovieById(id as string);
        setMovie(data);
        setLoading(false);
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#FF7F11" />
            </View>
        );
    }

    if (!movie) {
        return (
            <View style={styles.center}>
                <Text style={{ color: '#fff' }}>Film tidak ditemukan.</Text>
                <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                    <Text style={styles.backButtonText}>Kembali</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} bounces={false}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backIcon} onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                {movie.poster_url ? (
                    <Image source={{ uri: movie.poster_url }} style={styles.poster} />
                ) : (
                    <View style={[styles.poster, styles.noImage]}>
                        <Text style={styles.noImageText}>No Image</Text>
                    </View>
                )}
            </View>

            <View style={styles.content}>
                <Text style={styles.title}>{movie.title}</Text>
                {movie.imdb_rating && (
                    <Text style={styles.rating}>⭐ {movie.imdb_rating} / 10</Text>
                )}

                <Text style={styles.sectionTitle}>Overview</Text>
                <Text style={styles.overview}>{movie.overview || 'Tidak ada deskripsi tersedia.'}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f0f',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f0f0f',
    },
    header: {
        position: 'relative',
    },
    backIcon: {
        position: 'absolute',
        top: 50,
        left: 20,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    poster: {
        width: '100%',
        height: 500,
        resizeMode: 'cover',
    },
    noImage: {
        backgroundColor: '#222',
        justifyContent: 'center',
        alignItems: 'center',
    },
    noImageText: {
        color: '#888',
        fontSize: 16,
    },
    content: {
        padding: 20,
        marginTop: -30,
        backgroundColor: '#0f0f0f',
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 8,
    },
    rating: {
        fontSize: 16,
        color: '#f39c12',
        marginBottom: 20,
        fontWeight: '600',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
    },
    overview: {
        fontSize: 16,
        color: '#a1a1aa',
        lineHeight: 24,
    },
    backButton: {
        marginTop: 20,
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: '#FF7F11',
        borderRadius: 8,
    },
    backButtonText: {
        color: '#fff',
        fontWeight: 'bold',
    }
});
