import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';
import { StyledText as Text } from '../../components/StyledText';
import { getMovies, Movie } from '../../services/movieService';

export default function SearchScreen() {
    const [searchTerm, setSearchTerm] = useState('');
    const [movies, setMovies] = useState<Movie[]>([]);
    const [loading, setLoading] = useState(true);
    const [showSearch, setShowSearch] = useState(false);

    useEffect(() => {
        fetchMovies();
    }, []);

    const fetchMovies = async () => {
        setLoading(true);
        const data = await getMovies();
        setMovies(data);
        setLoading(false);
    };

    const filteredMovies = movies.filter((item) =>
        item.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Search Movie</Text>

            <TextInput
                style={styles.input}
                placeholder="Search..."
                placeholderTextColor="#888"
                value={searchTerm}
                onChangeText={setSearchTerm}
            />

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#ffffff" />
                </View>
            ) : (
                <FlatList
                    data={searchTerm.trim() ? filteredMovies : []}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={styles.card}
                            activeOpacity={0.8}
                            onPress={() => router.push(`/movie/${item.id}`)}
                        >
                            {item.poster_url ? (
                                <Image
                                    source={{ uri: item.poster_url }}
                                    style={styles.poster}
                                />
                            ) : (
                                <View style={[styles.poster, styles.noImage]}>
                                    <Text style={styles.noImageText}>No Image</Text>
                                </View>
                            )}

                            <View style={styles.info}>
                                <Text style={styles.cardTitle}>
                                    {item.title}
                                </Text>

                                {item.overview && (
                                    <Text
                                        numberOfLines={2}
                                        style={styles.overview}
                                    >
                                        {item.overview}
                                    </Text>
                                )}
                            </View>
                        </TouchableOpacity>
                    )}
                    ListEmptyComponent={() =>
                        searchTerm.trim().length > 0 ? (
                            <View style={styles.searchPopup}>
                                <Text style={{ color: '#fff' }}>
                                    Film tidak ditemukan
                                </Text>
                            </View>
                        ) : null
                    }
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#0f0f0f',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#1e1e1e',
        color: '#fff',
        paddingHorizontal: 16,
        paddingVertical: 12,
        height: 48,
        borderRadius: 20,
        marginBottom: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        flexDirection: 'row',
        backgroundColor: '#1a1a1a',
        marginBottom: 16,
        borderRadius: 12,
        overflow: 'hidden',
    },
    searchPopup: {
        flex: 1,
        justifyContent: 'flex-end',
        alignItems: 'center',
        backgroundColor: '#1e1e1e',
        borderRadius: 12,
        padding: 12,
        width: '40%',
        alignSelf: 'center',
    },
    poster: {
        width: 70,
        height: 105,
        backgroundColor: '#333',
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
        flex: 1,
        padding: 12,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 4,
    },
    rating: {
        fontSize: 14,
        color: '#f39c12',
        marginBottom: 8,
    },
    overview: {
        fontSize: 12,
        color: '#ccc',
    },
});