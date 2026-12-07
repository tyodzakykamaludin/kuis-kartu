// src/data.js

export const KATEGORI_OPTIONS = [
  { id: 'makan', label: 'Makan & Minum', color: '#f59e0b', icon: '🍲' },
  { id: 'kos', label: 'Kos & Tempat Tinggal', color: '#ef4444', icon: '🏠' },
  { id: 'main', label: 'Main & Hiburan', color: '#8b5cf6', icon: '🎮' },
  { id: 'transport', label: 'Transportasi', color: '#3b82f6', icon: '🛵' },
  { id: 'belanja', label: 'Belanja & Kebutuhan', color: '#ec4899', icon: '🛍️' },
  { id: 'tagihan', label: 'Tagihan & Utilitas', color: '#10b981', icon: '⚡' },
  { id: 'gaji', label: 'Gaji & Pendapatan', color: '#22c55e', icon: '💰' },
  { id: 'lainnya', label: 'Lain-lain', color: '#6b7280', icon: '📦' }
];

export const INITIAL_TRANSACTIONS = [
  { id: '1', date: '2026-10-20', title: 'Bayar Kos Bulan Oktober', category: 'kos', amount: 850000, type: 'expense' },
  { id: '2', date: '2026-10-21', title: 'Makan Siang & Warung', category: 'makan', amount: 35000, type: 'expense' },
  { id: '3', date: '2026-10-22', title: 'Nonton Bioskop & Coffee Shop', category: 'main', amount: 95000, type: 'expense' },
  { id: '4', date: '2026-10-23', title: 'Beli Bensin', category: 'transport', amount: 30000, type: 'expense' },
  { id: '5', date: '2026-10-24', title: 'Gaji Bulanan & Kiriman', category: 'gaji', amount: 2500000, type: 'income' }
];