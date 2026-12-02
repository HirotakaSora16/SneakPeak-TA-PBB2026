import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';

export default function TambahScreen({ navigation, tambahSepatu }) {
  const [kategori, setKategori] = useState('lokal');
  const [nama, setNama] = useState('');
  const [merek, setMerek] = useState('');
  const [harga, setHarga] = useState('');
  const [ukuran, setUkuran] = useState('');
  const [gambar, setGambar] = useState('');
  const [deskripsi, setDeskripsi] = useState('');

  const simpanSepatu = async () => {
    if (!nama || !merek || !harga) {
      Alert.alert('Peringatan', 'Nama, Merek, dan Harga wajib diisi!');
      return;
    }

    const sepatuBaru = {
      id: Date.now().toString(),
      nama,
      merek,
      harga,
      ukuran: ukuran || '39, 40, 41, 42',
      gambar: gambar || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
      deskripsi: deskripsi || 'Koleksi sepatu terbaru.'
    };

    await tambahSepatu(kategori, sepatuBaru);
    Alert.alert('Sukses', 'Sepatu baru berhasil ditambahkan!');
    setNama(''); setMerek(''); setHarga(''); setUkuran(''); setGambar(''); setDeskripsi('');
    navigation.navigate(kategori === 'lokal' ? 'Lokal' : 'Internasional');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Pilih Kategori:</Text>
      <View style={styles.rowKategori}>
        <TouchableOpacity
          style={[styles.btnKategori, kategori === 'lokal' && styles.btnAktif]}
          onPress={() => setKategori('lokal')}
        >
          <Text style={[styles.textKategori, kategori === 'lokal' && styles.textAktif]}>Sepatu Lokal</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.btnKategori, kategori === 'internasional' && styles.btnAktif]}
          onPress={() => setKategori('internasional')}
        >
          <Text style={[styles.textKategori, kategori === 'internasional' && styles.textAktif]}>Internasional</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Nama Sepatu *</Text>
      <TextInput style={styles.input} placeholder="Contoh: Compass Retrograde" value={nama} onChangeText={setNama} />

      <Text style={styles.label}>Merek *</Text>
      <TextInput style={styles.input} placeholder="Contoh: Compass" value={merek} onChangeText={setMerek} />

      <Text style={styles.label}>Harga *</Text>
      <TextInput style={styles.input} placeholder="Contoh: Rp 538.000" value={harga} onChangeText={setHarga} />

      <Text style={styles.label}>Ukuran Tersedia</Text>
      <TextInput style={styles.input} placeholder="Contoh: 39, 40, 41, 42" value={ukuran} onChangeText={setUkuran} />

      <Text style={styles.label}>Link Gambar (URL Opsional)</Text>
      <TextInput style={styles.input} placeholder="https://..." value={gambar} onChangeText={setGambar} />

      <Text style={styles.label}>Deskripsi</Text>
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Deskripsi singkat sepatu..."
        multiline
        value={deskripsi}
        onChangeText={setDeskripsi}
      />

      <TouchableOpacity style={styles.btnSimpan} onPress={simpanSepatu}>
        <Text style={styles.textSimpan}>Simpan ke Katalog</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#333', marginTop: 12, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, fontSize: 15 },
  rowKategori: { flexDirection: 'row', gap: 10, marginTop: 4 },
  btnKategori: { flex: 1, padding: 10, borderWidth: 1, borderColor: '#ccc', borderRadius: 8, alignItems: 'center' },
  btnAktif: { backgroundColor: '#1d3557', borderColor: '#1d3557' },
  textKategori: { color: '#333', fontWeight: 'bold' },
  textAktif: { color: '#fff' },
  btnSimpan: { backgroundColor: '#e63946', padding: 14, borderRadius: 8, alignItems: 'center', marginTop: 24, marginBottom: 40 },
  textSimpan: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});