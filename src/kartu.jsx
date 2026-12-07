function Kartu({ nomor, total, tanya, pilihan, onJawab }) {
  return (
    <div>
      <p>Pertanyaan {nomor} dari {total}</p>
      <h2>{tanya}</h2>
      {pilihan.map((teks, i) => (
        <button key={teks} onClick={() => onJawab(i)}>{teks}</button>
      ))}
    </div>
  );
}

export default Kartu; 