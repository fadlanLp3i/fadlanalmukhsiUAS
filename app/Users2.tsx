import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  Image,
} from 'react-native';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  // local images are numbers (require), remote URIs are strings
  avatar: number | string;
}

const UsersScreen: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const dummyUsers = [
      {
        id: 1,
        name: 'Fadlan Al Mukhsi',
        email: 'fadlanalmukhsin@gmail.com',
        role: 'Admin',
        avatar: require('../assets/fdln.jpg'),
      },
      {
        id: 2,
        name: 'Sule',
        email: 'prikitw15@gmail.com',
        role: 'User',
        avatar: require('../assets/sule.jpeg'),
      },
      {
        id: 3,
        name: 'Aziz',
        email: 'aziz22@gmail.com',
        role: 'Editor',
        avatar: require('../assets/download.jpeg'),
      },
    ];

    setTimeout(() => {
      setUsers(dummyUsers);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007BFF" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>User List</Text>
      {users.map((user) => (
        <View key={user.id} style={styles.card}>
          <View style={styles.userHeader}>
            <Image
              source={
                typeof user.avatar === 'string' ? { uri: user.avatar } : user.avatar
              }
              style={styles.avatar}
            />
            <View style={styles.userInfo}>
              <Text style={styles.userName}>{user.name}</Text>
              <Text style={styles.userEmail}>{user.email}</Text>
            </View>
          </View>
          <View style={styles.roleContainer}>
            <Text style={styles.roleText}>{user.role}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  roleContainer: {
    marginTop: 12,
    backgroundColor: '#e3f2fd',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  roleText: {
    color: '#1976d2',
    fontSize: 14,
    fontWeight: '500',
  },
});

export default UsersScreen;