const express = require('express');
const axios = require('axios');
const cors = require('cors');
const ngrok = require('ngrok');

const app = express();
app.use(cors());

// Endpoint API frontend
app.get('/search', async (req, res) => {
  const query = req.query.query;
  if (!query) return res.status(400).json({ error: 'Query kosong' });

  try {
    const apiUrl = `https://api.vreden.my.id/api/pinterest?query=${encodeURIComponent(query)}`;
    const result = await axios.get(apiUrl);
    res.json(result.data);
  } catch (err) {
    res.status(500).json({ error: 'Gagal fetch dari API', detail: err.message });
  }
});

// Jalankan server
const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`✅ Server lokal aktif di http://localhost:${PORT}`);

  try {
    const url = await ngrok.connect({
      addr: PORT,
      authtoken: '2ugtpRbAI7pZ4uIEpLBjTrp0HXz_XanSBduqnUD5s5k8jwx9' // ← masukkan token kamu di sini
    });

    console.log(`🌐 Proxy publik siap di: ${url}/search?query=kucing`);
  } catch (error) {
    console.error('❌ Gagal konek ke ngrok:', error.message);
  }
});