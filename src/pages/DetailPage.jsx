import React from 'react';
import PropTypes from 'prop-types';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { archiveNote, deleteNote, getNote, unarchiveNote } from '../utils/local-data';
import { formatDate } from '../components/NoteCard';
export default function DetailPage({ onChange }) {
  const { id } = useParams(); const navigate = useNavigate(); const note = getNote(id);
  if (!note) return <div className="empty-state"><h1>Catatan tidak ditemukan</h1><p>Catatan ini mungkin sudah dihapus atau alamatnya salah.</p><Link className="primary-btn" to="/">Kembali ke beranda</Link></div>;
  const toggleArchive = () => { note.archived ? unarchiveNote(id) : archiveNote(id); onChange(); navigate(note.archived ? '/archives' : '/'); };
  const remove = () => { if (window.confirm(`Yakin ingin menghapus “${note.title}”? Tindakan ini tidak bisa dibatalkan.`)) { deleteNote(id); onChange(); navigate(note.archived ? '/archives' : '/'); } };
  return <article className="detail-container animate-in"><Link className="back-link" to={note.archived ? '/archives' : '/'}>← &nbsp; Kembali ke {note.archived ? 'arsip' : 'catatan'}</Link><div className="detail-paper"><div className="note-label">{note.archived ? 'Diarsipkan' : 'Catatan Pribadi'}</div><h1>{note.title}</h1><p className="detail-date">◷ &nbsp; {formatDate(note.createdAt)}</p><hr /><div className="detail-body">{note.body}</div><div className="detail-actions"><button className="secondary-btn" type="button" onClick={toggleArchive}>{note.archived ? '↩  Batal Arsip' : '▣  Arsipkan'}</button><button className="danger-btn" type="button" onClick={remove}>♲  Hapus Catatan</button></div></div></article>;
}
DetailPage.propTypes = { onChange: PropTypes.func.isRequired };
