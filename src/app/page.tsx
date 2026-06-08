"use client"
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="home-hero">
      <p className="hero-title">SISTECH CAFE</p>
      <p className="hero-subtitle">Local Coffee brewed by Extraordinary Women in Indonesia</p>
      <Link className="subtitle menu-button" href="/menu" style={{fontSize: '0.9rem', color: '#fff', backgroundColor: '#ff74b1', padding: '5px 10px', borderRadius: '5px'}}>See our Menu</Link>
    </div>
    
  );
}