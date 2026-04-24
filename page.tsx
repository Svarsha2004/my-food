"use client"; // Required for hover effects and forms

import React, { useState } from 'react';

export default function Home() {
  const [submitted, setSubmitted] = useState(false);

  const foodItems = [
    { emoji: "🍕", name: "Cheesy Pizza", desc: "Crispy crust and melty goodness." },
    { emoji: "🍣", name: "Fresh Sushi", desc: "Art on a plate, tasted like heaven." },
    { emoji: "🍔", name: "Juicy Burgers", desc: "The ultimate comfort food stack." },
    { emoji: "🍦", name: "Gelato", desc: "Sweet, cold, and perfectly creamy." },
  ];

  return (
    <main style={{ fontFamily: 'system-ui, -apple-system, sans-serif', margin: 0, color: '#333', backgroundColor: '#fafafa' }}>
      
      {/* Header Section */}
      <header style={{ 
        background: 'linear-gradient(135deg, #FF416C 0%, #FF4B2B 100%)', 
        padding: '100px 20px', 
        textAlign: 'center', 
        color: 'white',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ fontSize: '4.5rem', margin: 0, fontWeight: '900', textTransform: 'uppercase' }}>
          FLAVOUR FIX
        </h1>
        <p style={{ fontSize: '1.4rem', opacity: 0.9 }}>Your daily dose of deliciousness</p>
      </header>

      {/* Food Gallery Section */}
      <section style={{ padding: '60px 20px', maxWidth: '1100px', margin: '0 auto' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '40px' }}>Top Cravings</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', 
          gap: '25px' 
        }}>
          {foodItems.map((item, index) => (
            <div 
              key={index}
              style={{
                padding: '40px 20px',
                borderRadius: '24px',
                background: '#fff',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                textAlign: 'center',
                transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05) translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.08)';
              }}
            >
              <div style={{ fontSize: '60px', marginBottom: '15px' }}>{item.emoji}</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '10px' }}>{item.name}</h3>
              <p style={{ color: '#777', lineHeight: '1.6' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommendation Form */}
      <section style={{ background: '#fff', padding: '80px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px', borderRadius: '30px', background: '#fdf2f2' }}>
          <h3>Got a Food Recommendation?</h3>
          <p>Tell me what I should try next!</p>
          {!submitted ? (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input type="text" placeholder="Dish name..." required style={{ padding: '12px', borderRadius: '10px', border: '1px solid #ddd' }} />
              <button type="submit" style={{ padding: '12px', borderRadius: '10px', border: 'none', background: '#FF416C', color: 'white', fontWeight: 'bold', cursor: 'pointer' }}>
                Send Suggestion 🚀
              </button>
            </form>
          ) : (
            <p style={{ color: '#FF416C', fontWeight: 'bold' }}>Thanks! Adding it to my list! 😋</p>
          )}
        </div>
      </section>

      {/* Footer Section */}
      <footer style={{ 
        background: '#111', 
        color: 'white', 
        padding: '80px 20px', 
        textAlign: 'center',
        borderTop: '8px solid #FF416C'
      }}>
        <h2 style={{ fontSize: '2rem', color: '#FF416C', marginBottom: '20px' }}>Let's Connect</h2>
        <p style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '5px' }}>Varsha Sagri</p>
        <p style={{ color: '#aaa', margin: '5px' }}>📞 +91 [7795468589]</p>
        <p style={{ color: '#aaa', margin: '5px' }}>📧 varshasagri0@gmail.com</p>
        <div style={{ marginTop: '30px', opacity: 0.5, fontSize: '0.9rem' }}>
          © {new Date().getFullYear()} Flavour Fix. Built with ❤️ for food.
        </div>
      </footer>
    </main>
  );
}
