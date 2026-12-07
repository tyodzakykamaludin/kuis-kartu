import { useState } from "react";
import { kartu } from "./data";
import Kartu from "./kartu";
import Skor from "./skor";

function Kuis() {
  const [nomor, setNomor] = useState(0);
  const [skor, setSkor] = useState(0);
  const [info, setInfo] = useState("");
  const [terkunci, setTerkunci] = useState(false);

  function lanjut() {
    setNomor(nomor + 1);
    setInfo("");
    setTerkunci(false);
  }

  function jawab(i) {
    if (terkunci) return;
    setTerkunci(true);

    if (i === kartu[nomor].benar) {
      setSkor(skor + 1);
      setInfo("Benar!");
    } else {
      setInfo("Salah");
    }

    setTimeout(lanjut, 800);
  }

  if (nomor >= kartu.length) {
    return (
      <div>
        <h2>Selesai!</h2>
        <p>Skor akhir: {skor} dari {kartu.length}</p>
      </div>
    );
  }

  return (
    <div>
      <Kartu
        nomor={nomor + 1}
        total={kartu.length}
        tanya={kartu[nomor].tanya}
        pilihan={kartu[nomor].pilihan}
        onJawab={jawab}
      />
      <p>{info}</p>
      <Skor nilai={skor} />
    </div>
  );
}

export default Kuis;