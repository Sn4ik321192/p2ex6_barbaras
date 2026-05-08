import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

interface User {
  id: number;
  name: string;
  email: string;
  gender: string;
  status: string;
}

function HomeScreen({ navigation }: any) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const getUsers = async () => {
    try {
      const response = await fetch(
        'https://gorest.co.in/public/v2/users'
      );

      const data = await response.json();

      setUsers(data);
      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#6200ee" />
        <Text style={styles.loadingText}>
          Загрузка пользователей...
        </Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>
        👥 Список пользователей
      </Text>

      <FlatList
        data={users}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate('Details', {
                user: item,
              })
            }
          >
            <Text style={styles.name}>
              {index + 1}. {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

function DetailsScreen({ route }: any) {
  const { user } = route.params;

  return (
    <View style={styles.detailsContainer}>
      <Text style={styles.detailsTitle}>
        👤 Информация о пользователе
      </Text>

      <View style={styles.detailsCard}>
        <Text style={styles.info}>
          <Text style={styles.bold}>ID:</Text> {user.id}
        </Text>

        <Text style={styles.info}>
          <Text style={styles.bold}>Имя:</Text> {user.name}
        </Text>

        <Text style={styles.info}>
          <Text style={styles.bold}>Email:</Text> {user.email}
        </Text>

        <Text style={styles.info}>
          <Text style={styles.bold}>Пол:</Text> {user.gender}
        </Text>

        <Text style={styles.info}>
          <Text style={styles.bold}>Статус:</Text> {user.status}
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: 'Пользователи',
          }}
        />

        <Stack.Screen
          name="Details"
          component={DetailsScreen}
          options={{
            title: 'Подробности',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 15,
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: '#333',
  },

  card: {
    backgroundColor: '#fff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.2,
    shadowRadius: 4,

    elevation: 5,
  },

  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#222',
  },

  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: 'bold',
  },

  detailsContainer: {
    flex: 1,
    backgroundColor: '#f4f4f4',
    padding: 20,
  },

  detailsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  detailsCard: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.2,
    shadowRadius: 4,

    elevation: 5,
  },

  info: {
    fontSize: 18,
    marginBottom: 15,
    color: '#333',
  },

  bold: {
    fontWeight: 'bold',
  },
});