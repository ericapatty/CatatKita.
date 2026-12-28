import React, { useState } from 'react';
import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom';
import NotesPage from './pages/NotesPage';
import DetailPage from './pages/DetailPage';
import NewNotePage from './pages/NewNotePage';
import NotFoundPage from './pages/NotFoundPage';
function AppLayout() {
  const [version, setVersion] = useState(0);
  const onChange = () => setVersion((old) => old + 1);
  return <div className="app-container"><header className="site-header"><div className="header-inner"><Link to="/" className="brand" aria-label="Kembali ke Catat Kita"><span className="brand-mark">✎</span><span>catat<span className="brand-accent">kita.</span></span></Link><nav className="navigation" aria-label="Navigasi utama"><NavLink end to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>▤ <span>Catatan</span></NavLink><NavLink to="/archives" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>▣ <span>Arsip</span></NavLink></nav><Link className="header-create" to="/notes/new">＋ <span>Catatan Baru</span></Link></div></header><main className="site-main"><Routes><Route path="/" element={<NotesPage version={version} />} /><Route path="/archives" element={<NotesPage archived version={version} />} /><Route path="/notes/new" element={<NewNotePage onChange={onChange} />} /><Route path="/notes/:id" element={<DetailPage onChange={onChange} />} /><Route path="*" element={<NotFoundPage />} /></Routes></main><footer className="site-footer">Dibuat dengan ♡ untuk setiap ide yang berarti. <span>© {new Date().getFullYear()} catatkita.</span></footer></div>;
}
export default function App() { return <BrowserRouter><AppLayout /></BrowserRouter>; }
