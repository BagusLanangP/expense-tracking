import express, { Application } from 'express';
import cors from 'cors';
import transactionRoutes from './modules/transaction/transaction.routes';

const app: Application =express();

// --- 1. MIDDLEWARE GLOBAL ---
app.use(cors());
app.use(express.json());

// --- 2. DAFTAR ROUTES / ENDPOINT ---
app.use('/api/transactions', transactionRoutes);  





// Route uji coba dasar
app.get('/', (req, res) => {
  res.json({ message: 'Expense Tracker API is running smoothly!' });
});

export default app;