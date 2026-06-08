"use client"
import { useState } from "react"

const MENU_ITEMS = [
  {
    id: 1,
    category: "coffee",
    name: "Espresso",
    description: "Strong, bold, and pure espresso flavor",
    image: "https://static.vecteezy.com/system/resources/previews/023/438/448/non_2x/espresso-coffee-cutout-free-png.png",
  },
  {
    id: 2,
    category: "coffee",
    name: "Latte",
    description: "Creamy milk with a soft espresso finish",
    image: "https://static.vecteezy.com/system/resources/thumbnails/023/742/327/small/latte-coffee-isolated-illustration-ai-generative-free-png.png",
  },
  {
    id: 3,
    category: "coffee",
    name: "Cappuccino",
    description: "Velvety foam on top of a rich espresso shot",
    image: "https://static.vecteezy.com/system/resources/previews/055/826/587/non_2x/cup-of-coffee-top-view-with-coffee-foam-free-png.png",
  },
  {
    id: 4,
    category: "non-coffee",
    name: "Hot Chocolate",
    description: "Warm, chocolatey, and perfect for cozy moments",
    image: "https://static.vecteezy.com/system/resources/previews/048/385/192/non_2x/hot-chocolate-with-marshmallows-in-a-mug-image-free-png.png",
  },
  {
    id: 5,
    category: "non-coffee",
    name: "Matcha Latte",
    description: "Smooth green tea latte with earthy sweetness",
    image: "https://png.pngtree.com/png-vector/20250211/ourmid/pngtree-matcha-latte-a-tall-glass-of-iced-green-tea-with-cream-png-image_15443763.png",
  },
  {
    id: 6,
    category: "pastry",
    name: "Croissant",
    description: "Flaky, buttery pastry with a golden crust",
    image: "https://png.pngtree.com/png-clipart/20230930/original/pngtree-croissant-cutout-png-file-png-image_13019052.png",
  },
  {
    id: 7,
    category: "pastry",
    name: "Red Velvet Cake",
    description: "Moist red velvet cake with cream cheese frosting",
    image: "https://static.vecteezy.com/system/resources/previews/055/450/249/non_2x/red-velvet-cake-slice-on-transparent-background-perfect-for-dessert-presentations-or-bakery-displays-red-velvet-cake-slice-isolated-on-background-free-png.png",
  },
  {
    id: 8,
    category: "coffee",
    name: "Americano",
    description: "Espresso diluted with hot water for a lighter taste",
    image: "https://png.pngtree.com/png-vector/20240812/ourmid/pngtree-coffee-americano-in-a-transparent-glass-mug-isolated-on-white-background-png-image_13458261.png",
  },
  {
    id: 9,
    category: "coffee",
    name: "Caramel Macchiato",
    description: "Espresso with steamed milk and caramel drizzle",
    image: "https://bunny-wp-pullzone-8lgzf5kyx3.b-cdn.net/assets/uploads/2023/08/sbx20190617-35641-caramelmacchiato-onwhite-corelib-srgb.png",
  },
  {
    id: 10,
    category: "non-coffee",
    name: "Strawberry Frappe",
    description: "Blended strawberry drink topped with whipped cream",
    image: "https://static.vecteezy.com/system/resources/previews/071/768/313/non_2x/strawberry-whipped-cream-frappe-delight-free-png.png",
  },
  {
    id: 11,
    category: "non-coffee",
    name: "Iced Thai Tea",
    description: "Sweet and creamy iced tea with a hint of spice",
    image: "https://png.pngtree.com/png-vector/20240628/ourmid/pngtree-iced-thai-tea-in-cafe-glass-style-png-image_12734310.png",
  },
  {
    id: 12,
    category: "non-coffee",
    name: "Vanilla Frappe",
    description: "Blended vanilla drink with a smooth and creamy texture",
    image: "https://static.vecteezy.com/system/resources/thumbnails/052/214/996/small/vanilla-milkshake-with-straw-on-transparent-background-ideal-for-refreshing-beverage-presentation-png.png",
   },
   {
    id: 13,
    category: "pastry",
    name: "Chocolate Chip Cookie",
    description: "Classic cookie loaded with chocolate chips",
    image: "https://png.pngtree.com/png-clipart/20240327/original/pngtree-cute-chocolate-chip-cookie-png-image_14689318.png",
   },
   {
    id: 14,
    category: "pastry",
    name: "Cinnamon Roll",
    description: "Soft, sweet roll swirled with cinnamon and topped with icing",
    image: "https://png.pngtree.com/png-vector/20231106/ourmid/pngtree-cinnamon-roll-png-image_10384947.png",  
   },
   {
    id: 15, category: "pastry",
    name: "Cream Puff",
    description: "Light and airy cream-filled pastry",
    image: "https://img.pikbest.com/png-images/20250507/golden-crispy-cream-puffs-with-whipped-filling-and-powdered-sugar_11702042.png!sw800",
   }
  ]
export default function Page() {
  const [filter, setFilter] = useState("all")
  const [hoveredFilter, setHoveredFilter] = useState(null)

  const filters = [
    { id: "all", label: "All" },
    { id: "coffee", label: "Coffee" },
    { id: "non-coffee", label: "Non-coffee" },
    { id: "pastry", label: "Pastry" },
  ]

  const visible = filter === "all" ? MENU_ITEMS : MENU_ITEMS.filter((m) => m.category === filter)
  const sortedVisible = [...visible].sort((a, b) => a.name.localeCompare(b.name))

  const buttonStyle = (id) => ({
    padding: "8px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    backgroundColor: filter === id ? "#ff74b1" : "#fff",
    color: filter === id ? "#fff" : "#000",
    fontSize: 15,
    boxShadow: filter === id ? "0 4px 12px rgba(255, 116, 177, 0.3)" : "none",
    transform: hoveredFilter === id ? "scale(1.08)" : "scale(1)",
    transition: "all 0.2s ease",
  })

  const containerStyle = { padding: 16 }
  const filterRowStyle = { display: "flex", gap: 12, marginBottom: 18 }
  const gridStyle = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }
  const cardStyle = { background: "#eee9e9", padding: 12, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }
  const imageStyle = { width: "100%", height: 160, objectFit: "cover", borderRadius: 8, marginTop: 8 }
  const categoryTextStyle = { margin: "6px 0 0", fontSize: 12, color: "#666" }

  return (
    <div style={containerStyle}>
      <div style={filterRowStyle}>
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            style={buttonStyle(f.id)}
            onMouseEnter={() => setHoveredFilter(f.id)}
            onMouseLeave={() => setHoveredFilter(null)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div style={gridStyle}>
        {sortedVisible.map((it) => (
          <div key={it.id} style={cardStyle}>
            <h4 style={{ margin: 0, color: '#262626f5' }}>{it.name}</h4>
            <img src={it.image} alt={it.name} style={imageStyle} />
            <p style={categoryTextStyle}>{it.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}