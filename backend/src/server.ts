import app from './app';

const PORT = process.env.PORT || 4000;

// Menyalakan server
app.listen(PORT, () => {
  console.log(`[server]: Server backend berhasil berjalan di http://localhost:${PORT}`);
});