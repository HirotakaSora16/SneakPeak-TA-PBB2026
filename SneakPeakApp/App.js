import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { DATA_AWAL } from './data/sepatuData';
import LokalScreen from './screens/LokalScreen';
import DetailLokalScreen from './screens/DetailLokalScreen';
import InternasionalScreen from './screens/InternasionalScreen';
import DetailInternasionalScreen from './screens/DetailInternasionalScreen';
import TambahScreen from './screens/TambahScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function LokalStack({ dataLokal, favorites, toggleFavorite }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ListLokal" options={{ title: 'Sepatu Lokal' }}>
        {(props) => (
          <LokalScreen
            {...props}
            data={dataLokal}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="DetailLokal" component={DetailLokalScreen} options={{ title: 'Detail Sepatu Lokal' }} />
    </Stack.Navigator>
  );
}

function InternasionalStack({ dataInternasional, favorites, toggleFavorite }) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ListInternasional" options={{ title: 'Sepatu Internasional' }}>
        {(props) => (
          <InternasionalScreen
            {...props}
            data={dataInternasional}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
          />
        )}
      </Stack.Screen>
      <Stack.Screen name="DetailInternasional" component={DetailInternasionalScreen} options={{ title: 'Detail Sepatu Internasional' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  const [sepatuList, setSepatuList] = useState(DATA_AWAL);
  const [favorites, setFavorites] = useState([]);

  // Muat data tersimpan dari memori HP saat aplikasi pertama kali dibuka
  useEffect(() => {
    const loadStorage = async () => {
      try {
        const savedSepatu = await AsyncStorage.getItem('@sneakpeak_data');
        const savedFav = await AsyncStorage.getItem('@sneakpeak_fav');
        if (savedSepatu) setSepatuList(JSON.parse(savedSepatu));
        if (savedFav) setFavorites(JSON.parse(savedFav));
      } catch (e) {
        console.error('Gagal memuat data lokal:', e);
      }
    };
    loadStorage();
  }, []);

  // Fungsi tambah sepatu baru langsung ke memori HP
  const tambahSepatu = async (kategori, sepatuBaru) => {
    const updated = {
      ...sepatuList,
      [kategori]: [...sepatuList[kategori], sepatuBaru]
    };
    setSepatuList(updated);
    await AsyncStorage.setItem('@sneakpeak_data', JSON.stringify(updated));
  };

  // Fungsi toggle favorit langsung ke memori HP
  const toggleFavorite = async (sepatu) => {
    const sudahAda = favorites.some((item) => item.id === sepatu.id);
    const updatedFav = sudahAda
      ? favorites.filter((item) => item.id !== sepatu.id)
      : [...favorites, sepatu];
    setFavorites(updatedFav);
    await AsyncStorage.setItem('@sneakpeak_fav', JSON.stringify(updatedFav));
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            let iconName = 'footsteps';
            if (route.name === 'Lokal') iconName = 'flag';
            else if (route.name === 'Internasional') iconName = 'globe';
            else if (route.name === 'Tambah') iconName = 'add-circle';
            else if (route.name === 'About') iconName = 'person';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#e63946',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Lokal">
          {() => (
            <LokalStack
              dataLokal={sepatuList.lokal}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Internasional">
          {() => (
            <InternasionalStack
              dataInternasional={sepatuList.internasional}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          )}
        </Tab.Screen>

        <Tab.Screen name="Tambah" options={{ headerShown: true, title: 'Tambah Sepatu Baru' }}>
          {(props) => <TambahScreen {...props} tambahSepatu={tambahSepatu} />}
        </Tab.Screen>

        <Tab.Screen name="About" options={{ headerShown: true, title: 'Tentang Aplikasi' }}>
          {(props) => <ProfileScreen {...props} favorites={favorites} toggleFavorite={toggleFavorite} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}