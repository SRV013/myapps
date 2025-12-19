import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus, CreditCard, Banknote, Landmark, CheckSquare, User, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import Button from '../../../components/ui/Button';
import ClientSelector from '../../../components/dashboard/ClientSelector';
import styles from './DashboardSales.module.css';

const DashboardSales = () => {
    // Dummy Database
    const initialProducts = [
        { id: 1, name: "Auriculares Wireless Premium", sku: "AUD-001", price: 129.99, stock: 45, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200", category: "Audio" },
        { id: 2, name: "Smart Watch Series 5", sku: "WTC-105", price: 299.00, stock: 28, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200", category: "Wearables" },
        { id: 3, name: "Teclado Mecánico RGB", sku: "KEY-042", price: 89.50, stock: 15, image: "https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&q=80&w=200", category: "Periféricos" },
        { id: 4, name: "Monitor 4K Ultra", sku: "MON-200", price: 450.00, stock: 8, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=200", category: "Monitores" },
        { id: 5, name: "Laptop Pro 15", sku: "LAP-500", price: 1299.00, stock: 5, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=200", category: "Laptops" },
        { id: 6, name: "Mouse Gamer Pro", sku: "MOU-303", price: 59.99, stock: 32, image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&q=80&w=200", category: "Periféricos" },
        { id: 7, name: "Cámara DSLR", sku: "CAM-001", price: 899.99, stock: 12, image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=200", category: "Cámaras" },
        { id: 8, name: "Tablet Air", sku: "TAB-010", price: 349.00, stock: 20, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=200", category: "Tablets" },
    ];

    // Generate dummy clients
    const clients = useMemo(() => {
        const list = [{ id: 0, name: "Cliente Mostrador" }];
        const names = ["Juan", "María", "Carlos", "Ana", "Luis", "Sofía", "Pedro", "Laura"];
        const lastNames = ["García", "Rodríguez", "López", "Martínez", "González", "Pérez", "Sánchez", "Romero"];
        for (let i = 1; i <= 50; i++) {
            const name = names[Math.floor(Math.random() * names.length)];
            const last = lastNames[Math.floor(Math.random() * lastNames.length)];
            list.push({ id: i, name: `${name} ${last} - ${Math.floor(1000 + Math.random() * 9000)}` });
        }
        return list;
    }, []);

    const paymentMethods = [
        { id: 'cash', name: 'Efectivo', icon: Banknote },
        { id: 'card', name: 'Tarjeta', icon: CreditCard },
        { id: 'transfer', name: 'Transferencia', icon: Landmark },
        { id: 'check', name: 'Cheque', icon: CheckSquare },
        { id: 'account', name: 'Cta. Corriente', icon: User },
    ];

    // State
    const [step, setStep] = useState('cart'); // 'cart' | 'checkout'
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todos');
    const [cart, setCart] = useState([]);

    const [selectedClient, setSelectedClient] = useState(clients[0]);
    const [selectedPayment, setSelectedPayment] = useState('cash');

    // UI Mobile State
    const [activeMobileTab, setActiveMobileTab] = useState('catalog');
    const [showSuccess, setShowSuccess] = useState(false);

    // Derived Data
    const categories = useMemo(() => {
        const cats = [...new Set(initialProducts.map(p => p.category))];
        return ['Todos', ...cats];
    }, [initialProducts]);

    const filteredProducts = useMemo(() => {
        return initialProducts.filter(p => {
            const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.sku.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [initialProducts, searchQuery, selectedCategory]);

    // Cart Actions
    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
    };

    const updateQuantity = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                return { ...item, quantity: Math.max(0, item.quantity + delta) };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    // Totals
    const cartTotal = useMemo(() => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }, [cart]);

    const cartItemCount = useMemo(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    const totalWithTax = useMemo(() => cartTotal * 1.21, [cartTotal]);

    const handleCheckout = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setCart([]);
            setStep('cart');
            setActiveMobileTab('catalog');
            setSelectedClient(clients[0]);
            setSelectedPayment('cash');
        }, 2000);
    };

    return (
        <div className={styles.salesContainer}>
            {/* Step 1: Cart View */}
            {step === 'cart' && (
                <>
                    {/* Catalog Column */}
                    <div className={`${styles.catalogColumn} ${activeMobileTab === 'cart' ? styles.hiddenMobile : ''}`}>
                        <div className={styles.searchBar}>
                            <Search color="#9ca3af" size={20} />
                            <input
                                type="text"
                                placeholder="Buscar productos..."
                                className={styles.searchInput}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className={styles.categories}>
                            {categories.map(cat => (
                                <div
                                    key={cat}
                                    className={`${styles.categoryChip} ${selectedCategory === cat ? styles.active : ''}`}
                                    onClick={() => setSelectedCategory(cat)}
                                >
                                    {cat}
                                </div>
                            ))}
                        </div>

                        <div className={styles.productsGrid}>
                            {filteredProducts.map(product => {
                                const cartItem = cart.find(item => item.id === product.id);
                                const qty = cartItem ? cartItem.quantity : 0;
                                return (
                                    <div key={product.id} className={styles.productCard} onClick={() => addToCart(product)}>
                                        <div style={{ position: 'relative' }}>
                                            <img src={product.image} alt={product.name} className={styles.productImage} />
                                            {qty > 0 && (
                                                <div className={styles.qtyOverlay} onClick={(e) => e.stopPropagation()}>
                                                    <button className={styles.cardQtyBtn} onClick={() => updateQuantity(product.id, 1)}>
                                                        <Plus size={14} />
                                                    </button>
                                                    <span className={styles.cardQtyValue}>{qty}</span>
                                                    <button className={styles.cardQtyBtn} onClick={() => updateQuantity(product.id, -1)}>
                                                        <Minus size={14} />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                        <div className={styles.productInfo}>
                                            <div className={styles.productName}>{product.name}</div>
                                            <div className={styles.productMeta}>
                                                <span className={styles.productSku}>{product.sku}</span>
                                                <span className={styles.productStock}>Stock: {product.stock}</span>
                                            </div>
                                            <div className={styles.productPrice}>${product.price.toFixed(2)}</div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Cart Column */}
                    <div className={`${styles.cartColumn} ${activeMobileTab === 'catalog' ? styles.hiddenMobile : ''}`}>
                        <div className={styles.cartHeader}>
                            <div className={styles.cartTitle}>Carrito ({cartItemCount})</div>
                            <Button
                                size="small"
                                variant="outline"
                                onClick={() => setCart([])}
                                disabled={cart.length === 0}
                            >
                                <Trash2 size={16} />
                            </Button>
                        </div>

                        <div className={styles.cartItems}>
                            {cart.length === 0 ? (
                                <div className={styles.emptyCart}>
                                    <ShoppingCart size={48} />
                                    <p>El carrito está vacío</p>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className={styles.cartItem}>
                                        <img src={item.image} alt={item.name} className={styles.cartItemImage} />
                                        <div className={styles.cartItemDetails}>
                                            <div className={styles.cartItemName}>{item.name}</div>
                                            <div className={styles.cartItemControls}>
                                                <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, -1)}>
                                                    <Minus size={12} />
                                                </button>
                                                <div className={styles.qtyValue}>{item.quantity}</div>
                                                <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, 1)}>
                                                    <Plus size={12} />
                                                </button>
                                                <div style={{ flex: 1 }}></div>
                                                <span className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className={styles.summary}>
                            <div className={styles.summaryTotal}>
                                ${(cartTotal * 1.21).toFixed(2)}
                            </div>
                            <Button
                                size="large"
                                className={styles.checkoutBtn}
                                disabled={cart.length === 0}
                                onClick={() => setStep('checkout')}
                            >
                                Cobrar <ArrowRight size={20} />
                            </Button>
                        </div>
                    </div>

                    {/* Mobile Navigation */}
                    <div className={styles.mobileBottomBar}>
                        <div className={styles.mobileTotal}>
                            <span>Total:</span>
                            <strong>${(cartTotal * 1.21).toFixed(2)}</strong>
                        </div>
                        <Button
                            size="small"
                            onClick={() => setActiveMobileTab(prev => prev === 'catalog' ? 'cart' : 'catalog')}
                        >
                            {activeMobileTab === 'catalog' ? `Ver Carrito (${cartItemCount})` : 'Seguir Comprando'}
                        </Button>
                    </div>
                </>
            )}

            {/* Step 2: Checkout View */}
            {step === 'checkout' && (
                <div className={styles.checkoutContainer}>
                    <div className={styles.checkoutHeader}>
                        <div className={styles.cartTitle}>Finalizar Venta</div>
                        <button className={styles.backBtn} onClick={() => setStep('cart')}>
                            <ArrowLeft size={16} /> Volver
                        </button>
                    </div>

                    <div className={styles.checkoutLayout}>
                        <div className={styles.checkoutLeft}>
                            <div className={styles.section}>
                                <h3 className={styles.sectionTitle}><User size={20} /> Cliente</h3>
                                <ClientSelector
                                    clients={clients}
                                    value={selectedClient}
                                    onChange={setSelectedClient}
                                />
                            </div>

                            <div className={styles.section}>
                                <h3 className={styles.sectionTitle}><CreditCard size={20} /> Método de Pago</h3>
                                <div className={styles.paymentGrid}>
                                    {paymentMethods.map(method => (
                                        <button
                                            key={method.id}
                                            className={`${styles.paymentBtn} ${selectedPayment === method.id ? styles.active : ''}`}
                                            onClick={() => setSelectedPayment(method.id)}
                                        >
                                            <method.icon size={20} />
                                            <span>{method.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.checkoutRight}>
                            <h3 className={styles.sectionTitle}>Resumen</h3>
                            <div className={styles.checkoutItems}>
                                {cart.map(item => (
                                    <div key={item.id} className={styles.checkoutItemRow}>
                                        <span>{item.quantity}x {item.name}</span>
                                        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.checkoutSummary}>
                                <div className={styles.summaryRow}>
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className={styles.summaryRow}>
                                    <span>IVA (21%)</span>
                                    <span>${(cartTotal * 0.21).toFixed(2)}</span>
                                </div>
                                <div className={styles.totalRow}>
                                    <span>Total</span>
                                    <span>${totalWithTax.toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                className={styles.checkoutBtn}
                                onClick={handleCheckout}
                                disabled={!selectedClient || showSuccess}
                            >
                                {showSuccess ? <span style={{ display: 'flex', gap: '0.5rem' }}><CheckCircle /> Confirmado</span> : 'Confirmar Venta'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardSales;
