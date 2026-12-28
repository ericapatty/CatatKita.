import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate } from 'react-router-dom';
import { addNote } from '../utils/local-data';
const LIMIT = 50;
export default function NewNotePage({ onChange }) {
  const [title, setTitle] = useState(''); const [body, setBody] = useState(''); const navigate = useNavigate();
  function save(event) { event.preventDefault(); if (!title.trim() || !body.trim()) return; addNote({ title: title.trim(), body: body.trim() }); onChange(); navigate('/'); }
  return <section className="editor-container animate-in"><Link to="/" className="back-link">← &nbsp; Kembali ke catatan</Link><div className="editor-card"><div className="eyebrow">IDE BARU, CERITA BARU</div><h1>Tulis Catatan<span className="title-dot">.</span></h1><p className="subtitle">Setiap ide hebat dimulai dari satu catatan kecil.</p><form onSubmit={save}><div className="field-top"><label htmlFor="note-title">Judul catatan</label><span>{title.length}/{LIMIT} karakter</span></div><input id="note-title" className="field-input" type="text" maxLength={LIMIT} placeholder="Beri judul untuk idemu..." required value={title} onChange={(event) => setTitle(event.target.value)} /><label className="body-label" htmlFor="note-body">Isi catatan</label><textarea id="note-body" className="body-input" placeholder="Hari ini aku ingin menulis tentang..." required rows="11" value={body} onChange={(event) => setBody(event.target.value)} /><div className="form-actions"><Link to="/" className="secondary-btn">Batal</Link><button type="submit" className="primary-btn" disabled={!title.trim() || !body.trim()}>✓ &nbsp; Simpan Catatan</button></div></form></div></section>;
}
NewNotePage.propTypes = { onChange: PropTypes.func.isRequired };
