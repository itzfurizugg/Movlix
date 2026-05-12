import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import {
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    useFonts,
} from '@expo-google-fonts/dm-sans';

export default function TabLayout() {
    const [fontsLoaded] = useFonts({
        DMSans_400Regular,
        DMSans_500Medium,
        DMSans_600SemiBold,
        DMSans_700Bold,
    });

    if (!fontsLoaded) return null;

    return (
        <Tabs
            screenOptions={{
                headerShown: false,

                headerStyle: {
                    backgroundColor: '#0f0f0f',
                },

                headerTintColor: '#FF7F11',

                tabBarStyle: {
                    position: 'absolute',
                    bottom: 20,
                    left: 16,
                    right: 16,

                    height: 70,

                    backgroundColor: '#181818',

                    borderTopWidth: 0,

                    paddingTop: 10,
                    paddingBottom: 10,

                    elevation: 0,

                    borderRadius: 999,

                    overflow: 'hidden',
                },

                tabBarItemStyle: {
                    borderRadius: 16,
                    marginHorizontal: 6,
                    marginVertical: 6,
                },

                tabBarActiveTintColor: '#FF7F11',
                tabBarInactiveTintColor: '#777',

                tabBarLabelStyle: {
                    fontSize: 12,
                    fontFamily: 'DMSans_600SemiBold',
                },

                sceneStyle: {
                    backgroundColor: '#0f0f0f',
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Beranda',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="home"
                            size={26}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="search"
                options={{
                    title: 'Cari',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="search"
                            size={26}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="genre"
                options={{
                    title: 'Genre',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="list"
                            size={26}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="favourite"
                options={{
                    title: 'Favorit',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="bookmark"
                            size={26}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profil',
                    tabBarIcon: ({ color, size }) => (
                        <Ionicons
                            name="person"
                            size={26}
                            color={color}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}