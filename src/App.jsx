
import { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("Beranda");
  const [form, setForm] = useState({ nama: "", nik: "", layanan: "Surat Keterangan Domisili", keterangan: "" });
  const [data, setData] = useState(() => JSON.parse(localStorage.getItem("pengajuan") || "[]"));

  const layanan = [
    "Surat Keterangan Domisili",
    "Surat Pengantar",
    "Administrasi Kependudukan",
    "Surat Keterangan Usaha",
    "Pengaduan Masyarakat"
  ];

  function simpan(e) {
    e.preventDefault();
    if (!form.nama || !form.nik) return alert("Nama dan NIK wajib diisi.");
    const baru = {
      ...form,
      id: "PL-" + Date.now(),
      tanggal: new Date().toLocaleDateString("id-ID"),
      status: "Menunggu"
    };
    const hasil = [baru, ...data];
    setData(hasil);
    localStorage.setItem("pengajuan", JSON.stringify(hasil));
    setForm({ nama: "", nik: "", layanan: layanan[0], keterangan: "" });
    alert("Pengajuan berhasil disimpan!");
    setPage("Riwayat");
  }

  function hapus(id) {
    if (!confirm("Hapus pengajuan ini?")) return;
    const hasil = data.filter(x => x.id !== id);
    setData(hasil);
    localStorage.setItem("pengajuan", JSON.stringify(hasil));
  }

  const menu = ["Beranda", "Layanan", "Pengajuan", "Riwayat", "Pengaduan"];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand"><span>🏛️</span><div><b>PELAYANAN PUBLIK</b><small>PORTAL TERPADU</small></div></div>
        <div className="side-title">MENU UTAMA</div>
        {menu.map(m => <button key={m} className={page === m ? "nav active" : "nav"} onClick={() => setPage(m)}>{m === "Beranda" ? "▦" : m === "Layanan" ? "▤" : m === "Pengajuan" ? "＋" : m === "Riwayat" ? "◷" : "✉"}　{m}</button>)}
        <div className="side-bottom">● Sistem Online<br/><small>Portal Pelayanan v1.0</small></div>
      </aside>

      <main className="main">
        <header className="header">
          <div><small>PORTAL / {page.toUpperCase()}</small><h2>{page}</h2></div>
          <span className="admin">👤 Pengguna Masyarakat</span>
        </header>

        {page === "Beranda" && <>
          <section className="hero">
            <div><small>SELAMAT DATANG</small><h1>Pelayanan Publik<br/>Dalam Satu Genggaman</h1><p>Akses layanan pemerintahan dengan mudah, cepat, dan transparan.</p><button className="gold" onClick={() => setPage("Layanan")}>Mulai Pelayanan →</button></div>
            <div className="hero-icon">🏛️</div>
          </section>
          <div className="stats">
            <div><small>Total Pengajuan</small><h2>{data.length}</h2></div>
            <div><small>Menunggu</small><h2>{data.filter(x=>x.status==="Menunggu").length}</h2></div>
            <div><small>Diproses</small><h2>{data.filter(x=>x.status==="Diproses").length}</h2></div>
            <div><small>Selesai</small><h2>{data.filter(x=>x.status==="Selesai").length}</h2></div>
          </div>
          <h3 className="section-title">Layanan Publik</h3>
          <div className="services">
            {layanan.map((l,i)=><article key={l}><div className="service-icon">{["📝","📄","🪪","🏢","💬"][i]}</div><h3>{l}</h3><p>Ajukan permohonan layanan secara online.</p><button onClick={()=>setPage(i===4?"Pengaduan":"Pengajuan")}>Pilih Layanan →</button></article>)}
          </div>
        </>}

        {(page === "Pengajuan" || page === "Pengaduan") && <section className="panel">
          <h2>{page === "Pengajuan" ? "Formulir Pengajuan Layanan" : "Formulir Pengaduan Masyarakat"}</h2>
          <p>Lengkapi informasi berikut dengan benar.</p>
          <form onSubmit={simpan}>
            <label>Nama Lengkap</label><input value={form.nama} onChange={e=>setForm({...form,nama:e.target.value})} placeholder="Masukkan nama lengkap" required/>
            <label>NIK</label><input value={form.nik} onChange={e=>setForm({...form,nik:e.target.value})} placeholder="Masukkan NIK" maxLength="16" required/>
            <label>Jenis Layanan</label><select value={page==="Pengaduan"?"Pengaduan Masyarakat":form.layanan} onChange={e=>setForm({...form,layanan:e.target.value})}>{(page==="Pengaduan"?["Pengaduan Masyarakat"]:layanan.slice(0,4)).map(l=><option key={l}>{l}</option>)}</select>
            <label>Keterangan / Keperluan</label><textarea value={form.keterangan} onChange={e=>setForm({...form,keterangan:e.target.value})} placeholder="Tuliskan keterangan..." rows="4"/>
            <button className="submit" type="submit">Kirim Permohonan</button>
          </form>
        </section>}

        {(page === "Riwayat" || page === "Layanan") && <section className="panel">
          <h2>{page === "Riwayat" ? "Riwayat Pengajuan" : "Daftar Layanan Tersedia"}</h2>
          {page === "Layanan" ? layanan.map(l=><div className="service-row" key={l}><span>📋　{l}</span><button onClick={()=>setPage(l==="Pengaduan Masyarakat"?"Pengaduan":"Pengajuan")}>Ajukan</button></div>) :
          data.length === 0 ? <p>Belum ada pengajuan. Silakan mulai pengajuan layanan.</p> :
          data.map(d=><div className="history" key={d.id}><div><b>{d.layanan}</b><small>{d.nama} • {d.tanggal} • {d.id}</small><p>{d.keterangan}</p></div><span className={"status "+d.status}>{d.status}</span><button onClick={()=>hapus(d.id)}>Hapus</button></div>)}
        </section>}

        <footer>© 2026 Portal Pelayanan Publik Terpadu | Pelayanan Mudah dan Transparan</footer>
      </main>
    </div>
  );
}
