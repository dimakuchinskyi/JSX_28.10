import React, { createContext, useState, useContext, useMemo } from 'react';

export const CartContext = createContext(null);

const initialProducts = [
	{ id: 1, name: 'Ноутбук', price: 20000 },
	{ id: 2, name: 'Навушники', price: 3000 },
	{ id: 3, name: 'Мишка', price: 1500 },
	{ id: 4, name: 'Клавіатура', price: 2500 },
];

export function CartProvider({ children }) {
	const [products] = useState(initialProducts);
	const [cart, setCart] = useState([]);

	function addToCart(product) {
		setCart((prev) => {
			const exist = prev.find((p) => p.id === product.id);
			if (exist) {
				return prev.map((p) => (p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p));
			}
			return [...prev, { ...product, quantity: 1 }];
		});
	}

	function removeFromCart(productId) {
		setCart((prev) => prev.filter((p) => p.id !== productId));
	}

		function clearCart() {
			setCart([]);
		}

	const total = useMemo(() => cart.reduce((s, p) => s + p.price * p.quantity, 0), [cart]);

		const itemsCount = useMemo(() => cart.reduce((s, p) => s + p.quantity, 0), [cart]);

		const value = useMemo(() => ({ products, cart, addToCart, removeFromCart, clearCart, total, itemsCount }), [products, cart, total, itemsCount]);

	return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
	const ctx = useContext(CartContext);
	if (!ctx) throw new Error('useCart must be used inside CartProvider');
	return ctx;
}
