import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';

export function formatDate(date) {
  return new Intl.DateTimeFormat('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(date));
}
export default function NoteCard({ note }) {
  return (
    <Link to={`/notes/${encodeURIComponent(note.id)}`} className="note-card" aria-label={`Buka catatan ${note.title}`}>
      <div className="card-top"><span className="note-label">{note.archived ? 'Diarsipkan' : 'Catatan'}</span><span className="card-arrow" aria-hidden="true">↗</span></div>
      <h3>{note.title}</h3>
      <p className="note-preview">{note.body.replace(/<[^>]*>/g, ' ')}</p>
      <div className="card-bottom"><span className="calendar-icon" aria-hidden="true">◷</span> {formatDate(note.createdAt)}</div>
    </Link>
  );
}
NoteCard.propTypes = { note: PropTypes.shape({ id: PropTypes.string.isRequired, title: PropTypes.string.isRequired, body: PropTypes.string.isRequired, createdAt: PropTypes.string.isRequired, archived: PropTypes.bool.isRequired }).isRequired };
