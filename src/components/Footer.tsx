"use client"
import { AiFillInstagram } from "react-icons/ai";
import { BsTwitter } from "react-icons/bs";
import { IoLogoWhatsapp } from "react-icons/io";
import { useState } from "react"

function Footer() {
  const [hovered, setHovered] = useState<string | null>(null)

  const getWrapperStyle = (id: string) => ({
    display: "inline-block",
    transform: hovered === id ? "scale(1.3)" : "scale(1)",
    transition: "transform 0.2s ease",
    cursor: "pointer",
  })
  return (
    <footer className="footer">
      <div style={{ display: "flex", gap: "20px", justifyContent: "center"}}>
        <a href="https://www.instagram.com/sistechcafe" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHovered("instagram")} onMouseLeave={() => setHovered(null)}>
            <AiFillInstagram size={30} style={getWrapperStyle("instagram")} />
        </a>
        <a href="https://twitter.com/sistechcafe" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHovered("twitter")} onMouseLeave={() => setHovered(null)}>
            <BsTwitter size={30} style={getWrapperStyle("twitter")} />
        </a>
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setHovered("whatsapp")} onMouseLeave={() => setHovered(null)}>
            <IoLogoWhatsapp size={30} style={getWrapperStyle("whatsapp")} />
        </a>
      </div>
        <p>Made with Love by Regina</p>
    </footer>
  )
}

export default Footer