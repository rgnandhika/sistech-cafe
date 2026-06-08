"use client"
import { useState } from "react"

const PROMOS = [
  {
    id: 1,
    title: "Buy 2 Get 1 Free",
    subtitle: "Any Beverage",
    discount: "50% OFF",
    description: "Purchase 2 drinks and get the 3rd one absolutely free!",
    color: "#ff74b1",
  },
  {
    id: 2,
    title: "Weekend Special",
    subtitle: "Friday to Sunday",
    discount: "30% OFF",
    description: "All pastries get 30% off every weekend!",
    color: "#6c5ce7",
  },
  {
    id: 3,
    title: "Morning Boost",
    subtitle: "6AM - 10AM",
    discount: "25% OFF",
    description: "Get 25% off any coffee drink during morning hours!",
    color: "#00b894",
  },
  {
    id: 4,
    title: "Loyalty Rewards",
    subtitle: "Every 5th Purchase",
    discount: "FREE DRINK",
    description: "Collect stamps and redeem for a free beverage!",
    color: "#fdcb6e",
  },
  {
    id: 5,
    title: "Bundle Deal",
    subtitle: "Coffee + Pastry",
    discount: "20% OFF",
    description: "Get any coffee and pastry combo at 20% discount!",
    color: "#e17055",
  },
  {
    id: 6,
    title: "Student Discount",
    subtitle: "With Valid ID",
    discount: "15% OFF",
    description: "Show your student ID and save 15% on all items!",
    color: "#0984e3",
  },
]

export default function Page() {
  const [hoveredPromo, setHoveredPromo] = useState(null)

  const heroStyle = {
    background: "#ff74b1",
    color: "#fff",
    padding: "60px 20px",
    textAlign: "center",
    borderRadius: 12,
    marginBottom: 40,
    boxShadow: "0 8px 32px rgba(255, 116, 177, 0.3)",
  }

  const heroTitleStyle = {
    fontSize: 48,
    fontWeight: "bold",
    margin: "0 0 10px",
    color: "#fff",
    textShadow: "2px 2px 8px rgba(50, 35, 42, 0.33)",
  }

  const heroSubtitleStyle = {
    fontSize: 20,
    fontWeight: 300,
    margin: 0,
    opacity: 0.95,
  }

  const containerStyle = { padding: "20px 16px", maxWidth: "1200px", margin: "0 auto" }

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 20,
    marginBottom: 40,
  }

  const promoCardStyle = (hovered) => ({
    background: "#fffffff3",
    borderRadius: 12,
    overflow: "hidden",
    boxShadow: hovered ? "0 12px 32px rgba(0,0,0,0.15)" : "0 4px 12px rgba(0,0,0,0.08)",
    transform: hovered ? "translateY(-8px)" : "translateY(0)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "1px solid rgba(0,0,0,0.05)",
  })

  const badgeStyle = (color) => ({
    background: color,
    color: "#fff",
    padding: "8px 16px",
    fontSize: 14,
    fontWeight: 600,
    display: "inline-block",
    marginBottom: 12,
    borderRadius: 20,
  })

  const contentStyle = { padding: 20 }

  const titleStyle = {
    fontSize: 20,
    fontWeight: "bold",
    margin: "0 0 6px",
    color: "#1a1a1a",
  }

  const descriptionStyle = {
    fontSize: 14,
    color: "#666",
    margin: "0 0 16px",
    lineHeight: 1.5,
  }

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h1 style={heroTitleStyle}>˚˖𓍢ִ໋❀ Sistech Caffe Promos ✮⋆˙</h1>
        <p style={heroSubtitleStyle}>Limited-time offers, don't miss out!</p>
      </div>

      <div style={gridStyle}>
        {PROMOS.map((promo) => (
          <div
            key={promo.id}
            style={promoCardStyle(hoveredPromo === promo.id)}
            onMouseEnter={() => setHoveredPromo(promo.id)}
            onMouseLeave={() => setHoveredPromo(null)}
          >
          
            <div style={contentStyle}>
              <div style={badgeStyle(promo.color)}>{promo.discount}</div>
              <h3 style={titleStyle}>{promo.title}</h3>
              <p style={{ margin: "4px 0 0", fontSize: 12, color: "#999" }}>{promo.subtitle}</p>
              <p style={descriptionStyle}>{promo.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}