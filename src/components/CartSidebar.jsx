import React from 'react';

export default function CartSidebar({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  checkout
}) {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      {/* Backdrop */}
      <div
        id="cart-backdrop"
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer Sidebar */}
      <div
        id="cart-sidebar"
        className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#0A0A0A]/95 backdrop-blur-md border-l border-white/10 text-white z-[101] flex flex-col transition-transform duration-300 ease-out shadow-2xl ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center">
          <h3 className="font-display font-bold text-xl uppercase tracking-widest text-white">
            SCANNED GOODS
          </h3>
          <button
            id="cart-close"
            onClick={onClose}
            className="w-10 h-10 border border-white/10 hover:bg-white hover:text-black flex items-center justify-center transition duration-300 focus:outline-none"
            aria-label="Close Cart"
          >
            <span className="material-symbols-outlined text-sm select-none">
              close
            </span>
          </button>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar" id="cart-items-container">
          {cart.length === 0 ? (
            <div id="cart-empty-msg" className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <span className="material-symbols-outlined text-neutral-600 text-5xl select-none animate-pulse">
                database
              </span>
              <p className="font-mono text-xs text-neutral-400 tracking-wider uppercase max-w-xs leading-relaxed">
                YOUR SCAN DATA BUFFER IS EMPTY. SECURE SPECIMENS TO TRANSMIT MERCHANDISE PAYOUT.
              </p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div
                key={`${item.name}-${item.size}`}
                className="flex justify-between items-center border-b border-white/5 pb-4 last:border-b-0 animate-fadeIn"
              >
                <div className="space-y-1">
                  <h4 className="font-display font-bold uppercase tracking-wider text-sm text-white">
                    {item.name}
                  </h4>
                  <p className="text-[10px] text-neutral-400 font-bold uppercase font-mono tracking-widest">
                    SIZE: {item.size} | QTY: {item.quantity}
                  </p>
                  <p className="text-xs text-[#00f2fe] font-mono">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {/* Quantity controls */}
                  <button
                    onClick={() => updateQuantity(index, -1)}
                    className="w-6 h-6 bg-neutral-900 border border-white/10 hover:bg-white hover:text-black flex items-center justify-center text-xs transition-colors duration-300 font-mono select-none"
                  >
                    -
                  </button>
                  <button
                    onClick={() => updateQuantity(index, 1)}
                    className="w-6 h-6 bg-neutral-900 border border-white/10 hover:bg-white hover:text-black flex items-center justify-center text-xs transition-colors duration-300 font-mono select-none"
                  >
                    +
                  </button>
                  {/* Delete button */}
                  <button
                    onClick={() => removeFromCart(index)}
                    className="ml-2 hover:text-red-500 text-neutral-500 transition-colors duration-300 focus:outline-none flex items-center"
                    aria-label="Remove item"
                  >
                    <span className="material-symbols-outlined text-sm select-none">
                      delete
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-white/10 bg-black/60 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                Subtotal
              </span>
              <span id="cart-subtotal" className="text-xl font-mono text-[#00f2fe] font-bold">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <button
              id="cart-checkout-btn"
              onClick={checkout}
              className="w-full py-4 bg-white hover:bg-slate-200 text-black font-bold uppercase tracking-widest text-xs transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,242,254,0.3)]"
            >
              TRANSMIT MERCHANDISE PAYOUT
            </button>
          </div>
        )}
      </div>
    </>
  );
}
