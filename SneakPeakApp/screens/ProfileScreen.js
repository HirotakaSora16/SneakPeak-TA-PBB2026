import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen({ favorites = [], toggleFavorite }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Bagian Profil Pembuat */}
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>SP</Text>
      </View>
      <Text style={styles.appTitle}>SneakPeak v1.0</Text>
      <Text style={styles.subtitle}>Aplikasi Katalog Koleksi Sepatu Lokal & Internasional</Text>
      
      <View style={styles.box}>
        <Text style={styles.label}>Dibuat Oleh:</Text>
        <Text style={styles.value}>MUHAMMAD DZAKWAN FAKHRIY HABIBIE</Text>
        <Text style={styles.label}>NIM:</Text>
        <Text style={styles.value}>21120120140134</Text>
        <Text style={styles.label}>Praktikum:</Text>
        <Text style={styles.value}>Pemrograman Perangkat Bergerak (PBB) 2026</Text>
      </View>

      {/* Bagian Daftar Sepatu Favorit */}
      <View style={styles.favSection}>
        <View style={styles.favHeader}>
          <Ionicons name="heart" size={22} color="#e63946" />
          <Text style={styles.favTitle}>Sepatu Favorit Saya ({favorites.length})</Text>
        </View>

        {favorites.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Belum ada sepatu favorit. Ketuk ikon ❤️ pada katalog sepatu untuk menambahkannya ke sini!</Text>
          </View>
        ) : (
          favorites.map((item) => (
            <View key={item.id} style={styles.favCard}>
              <Image source={{ uri: item.gambar }} style={styles.favImage} />
              <View style={styles.favInfo}>
                <Text style={styles.favMerek}>{item.merek}</Text>
                <Text style={styles.favNama}>{item.nama}</Text>
                <Text style={styles.favHarga}>{item.harga}</Text>
              </View>
              <TouchableOpacity onPress={() => toggleFavorite(item)} style={styles.removeBtn}>
                <Ionicons name="heart" size={24} color="#e63946" />
              </TouchableOpacity>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', backgroundColor: '#f8f9fa', padding: 20, paddingBottom: 40 },
  avatar: { width: 85, height: 85, borderRadius: 45, backgroundColor: '#1d3557', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 30, fontWeight: 'bold' },
  appTitle: { fontSize: 22, fontWeight: 'bold', color: '#1d3557' },
  subtitle: { fontSize: 13, color: '#666', textAlign: 'center', marginTop: 4, marginBottom: 20 },
  box: { width: '100%', backgroundColor: '#fff', padding: 18, borderRadius: 12, elevation: 2, marginBottom: 24 },
  label: { fontSize: 12, color: '#888', marginTop: 8 },
  value: { fontSize: 15, fontWeight: 'bold', color: '#222' },
  favSection: { width: '100%' },
  favHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, gap: 8 },
  favTitle: { fontSize: 18, fontWeight: 'bold', color: '#1d3557' },
  emptyBox: { backgroundColor: '#fff', padding: 20, borderRadius: 12, alignItems: 'center', borderWidth: 1, borderColor: '#eee' },
  emptyText: { color: '#777', textAlign: 'center', fontSize: 14, lineHeight: 20 },
  favCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 10, borderRadius: 10, marginBottom: 10, elevation: 2 },
  favImage: { width: 65, height: 65, borderRadius: 8 },
  favInfo: { flex: 1, marginLeft: 12 },
  favMerek: { fontSize: 11, color: '#888', fontWeight: 'bold' },
  favNama: { fontSize: 15, fontWeight: 'bold', color: '#222' },
  favHarga: { fontSize: 13, color: '#e63946', fontWeight: '600', marginTop: 2 },
  removeBtn: { padding: 6 }
});