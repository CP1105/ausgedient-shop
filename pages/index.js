
import React, { useState } from "react";
import { ShoppingCart, Search } from "lucide-react";

const items = [
  {
    id: 1,
    title: "Vintage Kaffeemaschine",
    description: "Funktioniert einwandfrei, leichte Gebrauchsspuren.",
    price: 25,
    image: "https://via.placeholder.com/300x200?text=Kaffeemaschine",
  },
  {
    id: 2,
    title: "Alte Stehlampe",
    description: "Retro-Look, voll funktionsfähig.",
    price: 35,
    image: "https://via.placeholder.com/300x200?text=Stehlampe",
  },
  {
    id: 3,
    title: "Holzstuhl mit Patina",
    description: "Stabil und charmant gebraucht.",
    price: 15,
    image: "https://via.placeholder.com/300x200?text=Holzstuhl",
  },
];

export default function Home() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [checkoutVisible, setCheckoutVisible] = useState(false);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ fontFamily: "'Helvetica Neue', sans-serif", backgroundColor: "#f6f6f6", color: "#222", padding: "40px 20px", maxWidth: 1200, margin: "0 auto" }}>
      <header style={{ marginBottom: 50 }}>
        <h1 style={{ fontSize: 32, fontWeight: "500", marginBottom: 10 }}>Ausgedient</h1>
        <p style={{ fontSize: 16, color: "#555" }}>Minimalistischer Online-Flohmarkt für gebrauchte Schätze</p>
      </header>

      <section style={{ display: "flex", gap: 12, marginBottom: 40 }}>
        <input
          type="text"
          placeholder="Suche Gegenstände..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            padding: "10px 14px",
            border: "1px solid #ccc",
            borderRadius: 8,
            fontSize: 14,
          }}
        />
        <button style={{
          backgroundColor: "#333",
          color: "white",
          padding: "10px 14px",
          border: "none",
          borderRadius: 8
        }}>
          <Search size={18} />
        </button>
      </section>

      <section style={{ marginBottom: 50 }}>
        <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 10 }}>Warenkorb</h2>
        {cart.length === 0 ? (
          <p style={{ color: "#888" }}>Dein Warenkorb ist noch leer.</p>
        ) : (
          <>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {cart.map((item, index) => (
                <li key={index}>
                  {item.title} – {item.price} €
                </li>
              ))}
            </ul>
            <p style={{ fontWeight: "500" }}>Gesamt: {total} €</p>
            <button onClick={() => setCheckoutVisible(true)} style={{
              marginTop: 10,
              backgroundColor: "#111",
              color: "white",
              border: "none",
              padding: "10px 14px",
              borderRadius: 6
            }}>Zur Kasse</button>
          </>
        )}
      </section>

      {checkoutVisible && (
        <section style={{
          border: "1px solid #ccc",
          borderRadius: 8,
          padding: 20,
          marginBottom: 40,
          backgroundColor: "#fff"
        }}>
          <h3 style={{ fontSize: 18, marginBottom: 10 }}>Bestellübersicht</h3>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>{item.title} – {item.price} €</li>
            ))}
          </ul>
          <p><strong>Gesamtsumme:</strong> {total} €</p>
          <button style={{
            marginTop: 10,
            marginRight: 10,
            backgroundColor: "#222",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: 6
          }}>Jetzt bestellen</button>
          <button onClick={() => setCheckoutVisible(false)} style={{
            backgroundColor: "transparent",
            border: "1px solid #ccc",
            padding: "8px 12px",
            borderRadius: 6
          }}>Abbrechen</button>
        </section>
      )}

      <main style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 30 }}>
        {filteredItems.map((item) => (
          <div key={item.id} style={{
            backgroundColor: "#fff",
            borderRadius: 8,
            padding: 16,
            boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
            transition: "transform 0.2s ease"
          }}>
            <img
              src={item.image}
              alt={item.title}
              style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 6, marginBottom: 12 }}
            />
            <h3 style={{ fontSize: 18, fontWeight: "500", marginBottom: 4 }}>{item.title}</h3>
            <p style={{ fontSize: 14, color: "#666", marginBottom: 6 }}>{item.description}</p>
            <p style={{ fontWeight: "bold", fontSize: 16 }}>{item.price} €</p>
            <button onClick={() => addToCart(item)} style={{
              marginTop: 10,
              width: "100%",
              backgroundColor: "#333",
              color: "white",
              border: "none",
              padding: "10px 14px",
              borderRadius: 6
            }}>
              <ShoppingCart size={16} /> In den Warenkorb
            </button>
          </div>
        ))}
      </main>
    </div>
  );
}
