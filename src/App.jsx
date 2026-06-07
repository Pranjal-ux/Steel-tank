import React, { useState, useCallback } from 'react';
import Preloader from './components/Preloader.jsx';
import Navbar from './components/Navbar.jsx';
import CanvasViewer from './components/CanvasViewer.jsx';
import HeroSection from './components/HeroSection.jsx';
import MarqueeBanner from './components/MarqueeBanner.jsx';
import LatestDrop from './components/LatestDrop.jsx';
import PowerStatement from './components/PowerStatement.jsx';
import TechSpecs from './components/TechSpecs.jsx';
import Community from './components/Community.jsx';
import Footer from './components/Footer.jsx';
import CartSidebar from './components/CartSidebar.jsx';

export default function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState('L');

  const addToCart = useCallback((name, priceStr, size) => {
    const price = parseFloat(priceStr);
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.name === name && item.size === size);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = { ...updated[existingIndex], quantity: updated[existingIndex].quantity + 1 };
        return updated;
      }
      return [...prev, { name, price, size, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((index, delta) => {
    setCart(prev => {
      const updated = [...prev];
      updated[index] = { ...updated[index], quantity: updated[index].quantity + delta };
      if (updated[index].quantity <= 0) {
        updated.splice(index, 1);
      }
      return updated;
    });
  }, []);

  const removeFromCart = useCallback((index) => {
    setCart(prev => {
      const updated = [...prev];
      updated.splice(index, 1);
      return updated;
    });
  }, []);

  const checkout = useCallback(() => {
    alert("ORDER TRANSMISSION COMPLETE. SYSTEM REDIRECTING TO SECURE MERCHANDISE PAYOUT...");
    setCart([]);
    setIsCartOpen(false);
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {/* Preloader */}
      <Preloader onComplete={() => setIsLoaded(true)} />

      {/* Ambient glow effects */}
      <div className="ambient-glow glow-1" />
      <div className="ambient-glow glow-2" />

      {/* Fixed Canvas with scroll-based animation */}
      {isLoaded && <CanvasViewer />}

      {/* Navbar */}
      <Navbar
        totalItems={totalItems}
        onCartOpen={() => setIsCartOpen(true)}
      />

      {/* Scroll spacer for the canvas animation */}
      <div className="scroll-spacer" />

      {/* Hero Section */}
      <HeroSection />

      {/* Marquee Banner */}
      <MarqueeBanner />

      {/* Latest Drop Products */}
      <LatestDrop
        addToCart={addToCart}
        selectedSize={selectedSize}
      />

      {/* Power Statement */}
      <PowerStatement />

      {/* Tech Specs & Size Selector */}
      <TechSpecs
        selectedSize={selectedSize}
        setSelectedSize={setSelectedSize}
        addToCart={addToCart}
      />

      {/* Community / Newsletter */}
      <Community />

      {/* Footer */}
      <Footer />

      {/* Cart Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        checkout={checkout}
      />
    </>
  );
}
