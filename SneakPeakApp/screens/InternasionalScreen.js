import React from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function InternasionalScreen({ navigation, data = [], favorites = [], toggleFavorite }) {
  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isFavorite = favorites.some((fav) => fav.id === item.id);

          return (
            <View style={styles.card}>
              <TouchableOpacity
                style={styles.cardContent}
                onPress={() => navigation.navigate('DetailInternasional', { sepatu: item })}
              >
                <Image source={{ uri: item.gambar }} style={styles.gambar} />
                <View style={styles.info}>
                  <Text style={styles.merek}>{item.merek}</Text>
                  <Text style={styles.nama}>{item.nama}</Text>
                  <Text style={styles.harga}>{item.harga}</Text>
                </View>
              </TouchableOpacity>

              <TouchableOpacity style={styles.loveBtn} onPress={() => toggleFavorite(item)}>
                <Ionicons
                  name={isFavorite ? 'heart' : 'heart-outline'}
                  size={26}
                  color={isFavorite ? '#e63946' : '#aaa'}
                />
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f4f4', padding: 12 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 10, marginBottom: 12, padding: 10, elevation: 2 },
  cardContent: { flexDirection: 'row', flex: 1 },
  gambar: { width: 85, height: 85, borderRadius: 8 },
  info: { marginLeft: 12, justifyContent: 'center', flex: 1 },
  merek: { fontSize: 12, color: '#888', fontWeight: 'bold' },
  nama: { fontSize: 16, fontWeight: 'bold', color: '#222', marginVertical: 2 },
  harga: { fontSize: 14, color: '#e63946', fontWeight: '600' },
  loveBtn: { padding: 8 }
});