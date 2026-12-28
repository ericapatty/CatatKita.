import React from 'react';
import PropTypes from 'prop-types';
import { Link, useSearchParams } from 'react-router-dom';
import NoteList from '../components/NoteList';
import { getActiveNotes, getArchivedNotes } from '../utils/local-data';
export default function NotesPage({ archived, version }) {
  const [params, setParams] = useSearchParams();
  const keyword = params.get('keyword') || '';
  // version memastikan daftar diperbarui setelah aksi catatan.
  void version;
  const notes = (archived ? getArchivedNotes() : getActiveNotes()).filter((note) => note.title.toLowerCase().includes(keyword.toLowerCase()));
  function onSearch(event) {
    const value = event.target.value;
    setParams(value ? { keyword: value } : {}, { replace: true });
  }
  return <section className="page animate-in">
    <div className="page-heading"><div><div className="eyebrow">RUANG IDEMU</div><h1>{archived ? 'Arsip Catatan' : 'Catatan Saya'}<span className="title-dot">.</span></h1><p className="subtitle">{archived ? 'Semua pemikiran yang kamu simpan untuk nanti.' : 'Simpan ide, rangkum pelajaran, dan temukan inspirasimu.'}</p></div><Link className="primary-btn heading-add" to="/notes/new"><span aria-hidden="true">＋</span> Tulis Catatan</Link></div>
    <div className="collection-heading"><div className="collection-label"><span className="section-icon">▦</span><div><h2>{archived ? 'Catatan tersimpan' : 'Semua catatan'}</h2><span>{notes.length} catatan ditemukan</span></div></div><label className="search-box"><span aria-hidden="true">⌕</span><input type="search" aria-label="Cari berdasarkan judul catatan" value={keyword} onChange={onSearch} placeholder="Cari judul catatan..." /></label></div>
    <NoteList notes={notes} emptyMessage={keyword ? 'Tidak ada judul yang cocok. Coba kata kunci lain.' : archived ? 'Catatan yang kamu arsipkan akan muncul di sini.' : 'Mulai tulis catatan pertamamu dengan tombol Tulis Catatan.'} />
    {!archived && <Link className="floating-add" to="/notes/new" aria-label="Buat catatan baru">＋</Link>}
  </section>;
}
NotesPage.propTypes = { archived: PropTypes.bool, version: PropTypes.number.isRequired };
NotesPage.defaultProps = { archived: false };
