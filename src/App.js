import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [siswa, setSiswa] = useState([]);
  const [formData, setFormData] = useState({ nama: '', kelas: '', npm: '', mata_kuliah: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('siswa')) || [];
    setSiswa(data);
  }, []);

  const simpanData = () => {
    localStorage.setItem('siswa', JSON.stringify(siswa));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setSiswa(siswa.map(s => 
        s.id === editId ? { ...formData, id: editId } : s
      ));
      setEditId(null);
    }else{
      const newSiswa = { id: Date.now(), ...formData };
      setSiswa([...siswa, newSiswa]);
    }
    setFormData({ nama: '', kelas: '', npm: '', mata_kuliah: '' });
    simpanData();
  };

  const editSiswa = (id) => {
    const siswaEdit = siswa.find(s => s.id === id);
    setFormData({ nama: siswaEdit.nama, kelas: siswaEdit.kelas, npm: siswaEdit.npm, mata_kuliah: siswaEdit.mata_kuliah });
    setEditId(id);
  };

  const hapusSiswa = (id) => {
    setSiswa(siswa.filter(s => s.id !== id));
    simpanData();
  };

  return (
    <div className="App">
      <h1>Aplikasi Web CRUD</h1>
      <form onSubmit={handleSubmit} className="form-input">
        <input
          type="text"
          placeholder="Nama"
          value={formData.nama}
          onChange={(e) => setFormData({...formData, nama: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Kelas"
          value={formData.kelas}
          onChange={(e) => setFormData({...formData, kelas: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="NPM"
          value={formData.npm}
          onChange={(e) => setFormData({...formData, npm: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Mata Kuliah"
          value={formData.mata_kuliah}
          onChange={(e) => setFormData({...formData, mata_kuliah: e.target.value})}
          required
        />
        <button type="submit">
          {editId ? 'Update' : 'Tambah Siswa'}
        </button>
      </form>
      <table className="tabel-siswa">
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Kelas</th>
            <th>NPM</th>
            <th>Mata Kuliah</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {siswa.map((s, index) => (
            <tr key={s.id}>
              <td>{index + 1}</td>
              <td>{s.nama}</td>
              <td>{s.kelas}</td>
              <td>{s.npm}</td>
              <td>{s.mata_kuliah}</td>
              <td>
                <button onClick={() => editSiswa(s.id)} className="btn-edit">Edit</button>
                <button onClick={() => hapusSiswa(s.id)} className="btn-hapus">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;