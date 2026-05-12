import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Avatar } from 'react-native-paper';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
        <View style={styles.profileHeader}>
            <Avatar.Image
            size={120}
            source={require('../../assets/images/F16.png')}
            />

            <Text style={styles.name}>My Profile</Text>
        </View>
        <View>
            <TouchableOpacity style={styles.logoutButton}>
                <Text style={styles.logoutButtonText}>Logout</Text>
            </TouchableOpacity>
        </View>
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
  },

  profileHeader: {
    alignItems: 'center',
    paddingTop: 40,
    paddingBottom: 20,
  },

  name: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 16,
  },

  logoutButton: {
    backgroundColor: '#ff6d6dff',
    padding: 16,
    margin: 30,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },

  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'DMSans_700Bold`',
  },
});