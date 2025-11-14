'use client';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-black/60 backdrop-blur p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold">StreamDash</Link>
        <nav className="hidden md:flex gap-6">
          <Link href="/">Home</Link>
          <a href="#" onClick={e=>e.preventDefault()}>Movies</a>
          <a href="#" onClick={e=>e.preventDefault()}>My List</a>
        </nav>
        <button className="md:hidden" onClick={()=>setOpen(!open)}>Menu</button>
      </div>
    </header>
  );
}
