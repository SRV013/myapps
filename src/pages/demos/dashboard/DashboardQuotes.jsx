import React, { useState, useMemo } from 'react';
import { Search, ShoppingCart, Trash2, Plus, Minus, FileText, ArrowRight, ArrowLeft, CheckCircle, User } from 'lucide-react';
import Button from '../../../components/ui/Button';
import ClientSelector from '../../../components/dashboard/ClientSelector';
import styles from './DashboardQuotes.module.css';

const DashboardQuotes = () => {
    // Dummy Database (Same as Sales)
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

    // Dummy Clients
    const generateClients = () => {
        const list = [{ id: 0, name: "Cliente Mostrador" }];
        const names = ["Juan", "María", "Carlos", "Ana", "Luis", "Sofía", "Pedro", "Laura"];
        const lastNames = ["García", "Rodríguez", "López", "Martínez", "González", "Pérez", "Sánchez", "Romero"];

        for (let i = 1; i <= 50; i++) {
            const name = names[Math.floor(Math.random() * names.length)];
            const last = lastNames[Math.floor(Math.random() * lastNames.length)];
            list.push({ id: i, name: `${name} ${last} - ${Math.floor(1000 + Math.random() * 9000)}` });
        }
        return list;
    };

    const clients = useMemo(() => generateClients(), []);

    // State
    const [step, setStep] = useState('cart'); // 'cart' | 'checkout'
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('Todos');
    const [cart, setCart] = useState([]);
    const [selectedClient, setSelectedClient] = useState(clients[0]);
    const [showSuccess, setShowSuccess] = useState(false);
    const [activeMobileTab, setActiveMobileTab] = useState('catalog');

    // Derived
    const filteredProducts = useMemo(() => {
        return initialProducts.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.sku.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    const categories = ['Todos', ...new Set(initialProducts.map(p => p.category))];

    const cartTotal = useMemo(() => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }, [cart]);

    const cartItemCount = useMemo(() => {
        return cart.reduce((total, item) => total + item.quantity, 0);
    }, [cart]);

    // Handlers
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
                const newQty = Math.max(0, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }).filter(item => item.quantity > 0));
    };

    const handleGenerateQuote = () => {
        if (cart.length === 0) return;

        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setCart([]);
            setSearchQuery('');
            setStep('cart');
            setActiveMobileTab('catalog');
            setSelectedClient(clients[0]);
        }, 2000);
    };

    return (
        <div className={styles.salesContainer}>
            {/* Step 1: Building Cart */}
            {step === 'cart' && (
                <>
                    {/* Catalog */}
                    <div className={`${styles.catalogColumn} ${activeMobileTab === 'cart' ? styles.hiddenMobile : ''}`}>
                        <div className={styles.searchBar}>
                            <Search color="#9ca3af" size={20} />
                            <input
                                type="text"
                                placeholder="Buscar productos para presupuesto..."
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

                    {/* Mini Cart */}
                    <div className={`${styles.cartColumn} ${activeMobileTab === 'catalog' ? styles.hiddenMobile : ''}`}>
                        <div className={styles.cartHeader}>
                            <div className={styles.cartTitle}>Items ({cartItemCount})</div>
                            <Button size="small" variant="outline" onClick={() => setCart([])} disabled={cart.length === 0}>
                                <Trash2 size={16} />
                            </Button>
                        </div>

                        <div className={styles.cartItems}>
                            {cart.length === 0 ? (
                                <div style={{ padding: '2rem', textAlign: 'center', color: '#9ca3af' }}>
                                    <FileText size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                                    <p>Agregue productos al presupuesto</p>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className={styles.cartItem}>
                                        <img src={item.image} alt={item.name} className={styles.cartItemImage} />
                                        <div className={styles.cartItemDetails}>
                                            <div className={styles.cartItemName}>{item.name}</div>
                                            <div className={styles.cartItemControls}>
                                                <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, -1)}><Minus size={12} /></button>
                                                <div className={styles.qtyValue}>{item.quantity}</div>
                                                <button className={styles.qtyBtn} onClick={() => updateQuantity(item.id, 1)}><Plus size={12} /></button>
                                                <div style={{ flex: 1 }}></div>
                                                <span className={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className={styles.summary}>
                            <div className={styles.loadingTotal} style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', textAlign: 'right' }}>
                                ${(cartTotal * 1.21).toFixed(2)}
                            </div>
                            <Button
                                size="large"
                                className={styles.checkoutBtn}
                                disabled={cart.length === 0}
                                onClick={() => setStep('checkout')}
                                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            >
                                Continuar <ArrowRight size={20} />
                            </Button>
                        </div>
                    </div>

                    <div className={styles.mobileBottomBar}>
                        <div>
                            <span style={{ fontSize: '0.875rem', color: 'var(--dash-text)' }}>Total: </span>
                            <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--dash-text)' }}>
                                ${(cartTotal * 1.21).toFixed(2)}
                            </span>
                        </div>
                        <Button
                            size="small"
                            onClick={() => setActiveMobileTab(prev => prev === 'catalog' ? 'cart' : 'catalog')}
                        >
                            {activeMobileTab === 'catalog' ? <>Ver Items ({cartItemCount})</> : <>Más Productos</>}
                        </Button>
                    </div>
                </>
            )}

            {/* Step 2: Finalize Quote */}
            {step === 'checkout' && (
                <div className={styles.checkoutContainer}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div className={styles.cartTitle}>Generar Presupuesto</div>
                        <button className={styles.backBtn} onClick={() => setStep('cart')}>
                            <ArrowLeft size={16} /> Volver
                        </button>
                    </div>

                    <div className={styles.checkoutLayout}>
                        {/* Left: Client Only */}
                        <div className={styles.checkoutLeft}>
                            <div>
                                <h3 className={styles.sectionTitle}><User size={20} /> Cliente del Presupuesto</h3>
                                <div className={styles.clientSearchWrapper}>
                                    <ClientSelector
                                        clients={clients}
                                        value={selectedClient}
                                        onChange={setSelectedClient}
                                        placeholder="Buscar cliente..."
                                    />
                                </div>
                            </div>

                            <div style={{ padding: '1.5rem', background: 'var(--dash-bg)', borderRadius: '0.5rem', border: '1px solid var(--dash-table-border)' }}>
                                <h4 style={{ fontWeight: 600, marginBottom: '0.5rem', color: 'var(--dash-text)' }}>Información Adicional</h4>
                                <p style={{ fontSize: '0.875rem', color: 'var(--dash-nav-text)', lineHeight: '1.5' }}>
                                    Este presupuesto tendrá una validez de 15 días. Los precios están sujetos a cambios sin previo aviso.
                                </p>
                            </div>
                        </div>

                        {/* Right: Summary */}
                        <div className={styles.checkoutRight}>
                            <h3 className={styles.sectionTitle}>Resumen ({cartItemCount})</h3>
                            <div className={styles.cartItems} style={{ flex: 1, maxHeight: '300px', overflowY: 'auto' }}>
                                {cart.map(item => (
                                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.875rem' }}>
                                        <div style={{ color: 'var(--dash-nav-text)' }}>
                                            {item.quantity}x {item.name}
                                        </div>
                                        <div style={{ fontWeight: 600, color: 'var(--dash-text)' }}>
                                            ${(item.price * item.quantity).toFixed(2)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.summary} style={{ background: 'transparent', borderTop: '2px dashed var(--dash-table-border)' }}>
                                <div className={styles.summaryRow}>
                                    <span>Subtotal</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className={styles.summaryRow}>
                                    <span>Impuestos (21%)</span>
                                    <span>${(cartTotal * 0.21).toFixed(2)}</span>
                                </div>
                                <div className={styles.totalRow}>
                                    <span>Total Presupuesto</span>
                                    <span style={{ fontSize: '1.5rem', color: '#2563eb' }}>${(cartTotal * 1.21).toFixed(2)}</span>
                                </div>
                            </div>

                            <Button
                                className={styles.checkoutBtn}
                                disabled={showSuccess || !selectedClient}
                                onClick={handleGenerateQuote}
                                style={{ marginTop: '1.5rem' }}
                            >
                                {showSuccess ? (
                                    <>
                                        <CheckCircle size={20} style={{ marginRight: '0.5rem' }} /> ¡Presupuesto Creado!
                                    </>
                                ) : 'Generar PDF'}
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DashboardQuotes;
