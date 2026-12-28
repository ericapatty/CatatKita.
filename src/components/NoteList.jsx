import React from 'react';
import PropTypes from 'prop-types';
import NoteCard from './NoteCard';
export default function NoteList({ notes, emptyMessage }) {
  if (!notes.length) return <div className="empty-state"><div className="empty-icon" aria-hidden="true">✎</div><h3>Belum ada catatan</h3><p>{emptyMessage}</p></div>;
  return <div className="notes-grid">{notes.map((note) => <NoteCard key={note.id} note={note} />)}</div>;
}
NoteList.propTypes = { notes: PropTypes.arrayOf(PropTypes.object).isRequired, emptyMessage: PropTypes.string.isRequired };
