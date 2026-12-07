// src/App.jsx
import { useState, useEffect } from 'react';
import { KATEGORI_OPTIONS, INITIAL_TRANSACTIONS } from './data';

export default function App() {
  // --- STATE AKUN / AUTH ---
  const [user, setUser] = useState(() => {
    return localStorage.getItem('activeUser') || null;
  });
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  // --- STATE TRANSAKSI ---
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('pengeluaran_data');
    return saved ? JSON.parse(saved) : INITIAL_TRANSACTIONS;
  });

  // --- STATE FORM TRANSAKSI BARU ---
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('makan');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Simpan data transaksi ke localStorage saat ada perubahan
  useEffect(() => {
    localStorage.setItem('pengeluaran_data', JSON.stringify(transactions));
  }, [transactions]);

  // Handle Login / Register
  const handleLogin = (e) => {
    e.preventDefault();
    if (usernameInput.trim()) {
      setUser(usernameInput.trim());
      localStorage.setItem('activeUser', usernameInput.trim());
      setUsernameInput('');
      setPasswordInput('');
    }
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('activeUser');
  };

  // Tambah Transaksi
  const handleAddTransaction = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newTx = {
      id: Date.now().toString(),
      title,
      amount: parseFloat(amount),
      type,
      category: type === 'expense' ? category : 'gaji',
      date
    };

    setTransactions([newTx, ...transactions]);
    setTitle('');
    setAmount('');
  };

  // Hapus Transaksi
  const handleDelete = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  // Kalkulasi Keuangan
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  // Format Rupiah
  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  // --- JIKA BELUM LOGIN (TAMPILKAN LAYAR LOGIN) ---
  if (!user) {
    return (
      <div className="auth-card">
        <h2>🔒 Login Keuangan</h2>
        <p style={{ color: '#94a3b8', marginBottom: '20px', fontSize: '14px' }}>
          Masukkan nama akun untuk mencatat pengeluaran Anda.
        </p>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username / Nama Akun"
            value={usernameInput}
            onChange={(e) => setUsernameInput(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Kata Sandi (Opsional)"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '10px' }}>
            Masuk / Daftar Akun
          </button>
        </form>
      </div>
    );
  }

  // --- JIKA SUDAH LOGIN (TAMPILKAN DASHBOARD) ---
  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <div>
          <h2>📊 Pengelola Keuangan</h2>
          <p style={{ color: '#94a3b8', fontSize: '14px' }}>Aplikasi Pencatat Pengeluaran Interaktif</p>
        </div>
        <div className="user-info">
          <span className="badge">👤 {user}</span>
          <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '13px' }}>
            Keluar
          </button>
        </div>
      </div>

      {/* Ringkasan Keuangan (3 Kartu Sejajar Horizontal) */}
      <div className="summary-grid">
        <div className="summary-card saldo">
          <p>Total Saldo Bersih</p>
          <h3>{formatRupiah(totalBalance)}</h3>
        </div>
        <div className="summary-card pemasukan">
          <p>Total Pemasukan</p>
          <h3>{formatRupiah(totalIncome)}</h3>
        </div>
        <div className="summary-card pengeluaran">
          <p>Total Pengeluaran</p>
          <h3>{formatRupiah(totalExpense)}</h3>
        </div>
      </div>

      {/* Kontainer Grid 2 Kolom (Kiri: Grafik, Kanan: Form Tambah Transaksi) */}
      <div className="dashboard-grid">
        {/* Grafik Pengeluaran per Kategori */}
        <div className="chart-section">
          <h3>📈 Grafik Pengeluaran Kategori</h3>
          {totalExpense === 0 ? (
            <p style={{ color: '#94a3b8', marginTop: '10px' }}>Belum ada data pengeluaran.</p>
          ) : (
            KATEGORI_OPTIONS.map((kat) => {
              const katTotal = transactions
                .filter(t => t.type === 'expense' && t.category === kat.id)
                .reduce((sum, t) => sum + t.amount, 0);

              const percentage = totalExpense > 0 ? Math.round((katTotal / totalExpense) * 100) : 0;

              if (katTotal === 0) return null;

              return (
                <div key={kat.id} className="chart-row">
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                    <span>{kat.icon} {kat.label}</span>
                    <span style={{ fontWeight: '600' }}>{formatRupiah(katTotal)} ({percentage}%)</span>
                  </div>
                  <div className="chart-bar-bg">
                    <div
                      className="chart-bar-fill"
                      style={{ width: `${percentage}%`, backgroundColor: kat.color }}
                    ></div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Form Tambah Transaksi */}
        <div className="form-card">
          <h3>➕ Tambah Transaksi Baru</h3>
          <form onSubmit={handleAddTransaction} className="form-grid">
            <input
              type="text"
              placeholder="Keterangan (misal: Makan Siang)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Jumlah (Rp)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="expense">Pengeluaran 🔴</option>
              <option value="income">Pemasukan 🟢</option>
            </select>
            {type === 'expense' && (
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {KATEGORI_OPTIONS.map(k => (
                  <option key={k.id} value={k.id}>{k.icon} {k.label}</option>
                ))}
              </select>
            )}
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Simpan Transaksi</button>
          </form>
        </div>
      </div>

      {/* Riwayat Transaksi */}
      <div className="transaction-section">
        <h3>📝 Riwayat Transaksi</h3>
        <div className="transaction-list">
          {transactions.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>Belum ada riwayat transaksi.</p>
          ) : (
            transactions.map((t) => {
              const katInfo = KATEGORI_OPTIONS.find(k => k.id === t.category) || { icon: '💰', label: 'Umum' };
              return (
                <div key={t.id} className="transaction-item">
                  <div className="item-left">
                    <span className="item-icon">{t.type === 'expense' ? katInfo.icon : '💵'}</span>
                    <div>
                      <strong style={{ display: 'block', fontSize: '15px' }}>{t.title}</strong>
                      <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                        {t.date} • {t.type === 'expense' ? katInfo.label : 'Pemasukan'}
                      </span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={t.type === 'income' ? 'amount-income' : 'amount-expense'}>
                      {t.type === 'income' ? '+' : '-'} {formatRupiah(t.amount)}
                    </span>
                    <button onClick={() => handleDelete(t.id)} className="btn btn-danger" style={{ padding: '4px 8px', fontSize: '12px' }}>
                      Hapus
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}