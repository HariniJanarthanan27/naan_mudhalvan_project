import React, { useState } from "react";

function App() {
  const products = [
    {
      id: 1,
      name: "iPhone 15",
      price: 80000,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab"
    },
    {
      id: 2,
      name: "Samsung S24",
      price: 70000,
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf"
    },
    {
      id: 3,
      name: "Laptop",
      price: 55000,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 4,
      name: "Headphones",
      price: 3500,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
      id: 5,
      name: "Smart Watch",
      price: 4500,
      image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12"
    },
    {
      id: 6,
      name: "Gaming Mouse",
      price: 2000,
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db"
    },
    {
      id: 7,
      name: "Keyboard",
      price: 3000,
      image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae"
    },
    {
      id: 8,
      name: "Shoes",
      price: 2500,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
      id: 9,
      name: "Backpack",
      price: 1800,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62"
    },
    {
      id: 10,
      name: "Camera",
      price: 45000,
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32"
    }
  ];

  const [cart, setCart] = useState([]);
  const [page, setPage] = useState("shop");

  const addToCart = (product) => {
    const exist = cart.find((item) => item.id === product.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const changeQty = (id, val) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty + val }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const styles = {
    app: {
      background: "#f3e8ff",
      minHeight: "100vh",
      fontFamily: "Arial",
      paddingBottom: "30px",
    },
    header: {
      background: "linear-gradient(90deg,#6a0dad,#9333ea)",
      padding: "20px",
      textAlign: "center",
      color: "white",
    },
    navBtn: {
      margin: "10px",
      padding: "10px 20px",
      border: "none",
      borderRadius: "10px",
      cursor: "pointer",
      background: "white",
      color: "purple",
      fontWeight: "bold",
    },
    productGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
      gap: "20px",
      padding: "20px",
    },
    card: {
      background: "white",
      padding: "15px",
      borderRadius: "15px",
      textAlign: "center",
      boxShadow: "0 0 10px #ccc",
    },
    img: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
      borderRadius: "10px",
    },
    btn: {
      background: "#8b5cf6",
      color: "white",
      border: "none",
      padding: "10px",
      borderRadius: "10px",
      cursor: "pointer",
      margin: "5px",
    },
    payment: {
      width: "350px",
      margin: "30px auto",
      background: "white",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 0 10px #ccc",
    },
    input: {
      width: "100%",
      padding: "10px",
      margin: "10px 0",
      boxSizing: "border-box",
    },
    cartItem: {
      display: "flex",
      background: "white",
      margin: "10px 20px",
      padding: "15px",
      borderRadius: "10px",
      gap: "20px",
      alignItems: "center",
    }
  };

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <h1>🛒 RINIX SHOPY</h1>

        <button style={styles.navBtn} onClick={() => setPage("shop")}>
          Products
        </button>

        <button style={styles.navBtn} onClick={() => setPage("cart")}>
          Cart ({cart.length})
        </button>

        <button style={styles.navBtn} onClick={() => setPage("payment")}>
          Payment
        </button>
      </div>

      {page === "shop" && (
        <div style={styles.productGrid}>
          {products.map((product) => (
            <div key={product.id} style={styles.card}>
              <img src={product.image} alt={product.name} style={styles.img} />
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button
                style={styles.btn}
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {page === "cart" && (
        <div>
          <h2 style={{ textAlign: "center" }}>Your Cart</h2>

          {cart.length === 0 && (
            <p style={{ textAlign: "center" }}>Cart is Empty</p>
          )}

          {cart.map((item) => (
            <div key={item.id} style={styles.cartItem}>
              <img src={item.image} alt={item.name} width="100" height="100" />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button
                  style={styles.btn}
                  onClick={() => changeQty(item.id, -1)}
                >
                  -
                </button>

                <span>{item.qty}</span>

                <button
                  style={styles.btn}
                  onClick={() => changeQty(item.id, 1)}
                >
                  +
                </button>

                <button
                  style={styles.btn}
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h2 style={{ textAlign: "center" }}>
            Total: ₹{total}
          </h2>
        </div>
      )}

      {page === "payment" && (
        <div style={styles.payment}>
          <h2>Payment Page</h2>

          <input
            style={styles.input}
            placeholder="Bank Holder Name"
          />

          <input
            style={styles.input}
            placeholder="Account Number"
          />

          <input
            style={styles.input}
            placeholder="IFSC Code"
          />

          <h3>Total Amount: ₹{total}</h3>

          <button
            style={{ ...styles.btn, width: "100%" }}
            onClick={() => alert("Payment Successful ✅")}
          >
            Pay Now
          </button>
        </div>
      )}
    </div>
  );
}

export default App;