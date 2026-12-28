import React from 'react';
import { Link } from 'react-router-dom';
export default function NotFoundPage() { return <div className="notfound"><div className="notfound-number">404<span>.</span></div><h1>Ups, halaman tidak ditemukan.</h1><p>Sepertinya halaman yang kamu cari tidak ada di sini.</p><Link to="/" className="primary-btn">← Kembali ke Beranda</Link></div>; }
