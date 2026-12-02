const express = require('express');
const cors = require('cors');
const fs = require('fs');
const dataSepatu = require('./sepatu.json');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API SneakPeak Aktif! Gunakan /api/lokal atau /api/internasional');
});

app.get('/api/lokal', (req, res) => {
  res.json(dataSepatu.lokal);
});

app.get('/api/internasional', (req, res) => {
  res.json(dataSepatu.internasional);
});

app.post('/api/tambah', (req, res) => {
  const { kategori, nama, merek, harga, ukuran, gambar, deskripsi } = req.body;

  const sepatuBaru = {
    id: Date.now(),
    nama,
    merek,
    harga,
    ukuran,
    gambar: gambar || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    deskripsi
  };

  if (kategori === 'internasional') {
    dataSepatu.internasional.push(sepatuBaru);
  } else {
    dataSepatu.lokal.push(sepatuBaru);
  }

  fs.writeFileSync('./sepatu.json', JSON.stringify(dataSepatu, null, 2));

  res.status(201).json({ pesan: 'Sepatu berhasil ditambahkan!', data: sepatuBaru });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server API SneakPeak berjalan di http://0.0.0.0:${PORT}`);
});