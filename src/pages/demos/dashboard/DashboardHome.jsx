import React from 'react';
import { MoreVertical, Filter, Download } from 'lucide-react';
import styles from './Dashboard.module.css';
import Button from '../../../components/ui/Button';

const DashboardHome = () => {
    // Dummy Data
    const products = [
        { id: 1, name: "Auriculares Wireless Premium", sku: "AUD-001", stock: 45, price: "$129.99", status: "En Stock", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=200" },
        { id: 2, name: "Smart Watch Series 5", sku: "WTC-105", stock: 12, price: "$299.00", status: "Poco Stock", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=200" },
        { id: 3, name: "Teclado Mecánico RGB", sku: "KEY-042", stock: 89, price: "$89.50", status: "En Stock", image: "https://images.unsplash.com/photo-1587829741301-351d52d7e0d3?auto=format&fit=crop&q=80&w=200" },
        { id: 4, name: "Monitor 4K Ultra", sku: "MON-200", stock: 0, price: "$450.00", status: "Agotado", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&q=80&w=200" },
        { id: 5, name: "Laptop Pro 15", sku: "LAP-500", stock: 23, price: "$1299.00", status: "En Stock", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=200" },
    ];

    return (
        <div>
            {/* Stats Overview */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Ventas Totales</h3>
                    <div className={styles.statValue}>$24,500</div>
                    <span style={{ color: '#10b981', fontSize: '0.875rem' }}>+15% mes anterior</span>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Pedidos Activos</h3>
                    <div className={styles.statValue}>45</div>
                    <span style={{ color: '#6b7280', fontSize: '0.875rem' }}>12 pendientes de envío</span>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Clientes Nuevos</h3>
                    <div className={styles.statValue}>128</div>
                    <span style={{ color: '#10b981', fontSize: '0.875rem' }}>+8% esta semana</span>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Productos Bajos en Stock</h3>
                    <div className={styles.statValue}>4</div>
                    <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>Requieren atención</span>
                </div>
            </div>

            {/* Product Catalog */}
            <div className={styles.catalogSection}>
                <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>Catálogo de Productos</h3>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <Button variant="outline" size="small" style={{ gap: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <Filter size={16} /> Filtrar
                        </Button>
                        <Button variant="secondary" size="small" style={{ gap: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <Download size={16} /> Exportar
                        </Button>
                    </div>
                </div>
                <div className={styles.tableWrapper}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th>SKU</th>
                                <th>Precio</th>
                                <th>Stock</th>
                                <th>Estado</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map((product) => (
                                <tr key={product.id}>
                                    <td>
                                        <div className={styles.productNameCell}>
                                            <img src={product.image} alt={product.name} className={styles.productImage} />
                                            <span style={{ fontWeight: 500 }}>{product.name}</span>
                                        </div>
                                    </td>
                                    <td>{product.sku}</td>
                                    <td>{product.price}</td>
                                    <td>{product.stock}</td>
                                    <td>
                                        <span className={`${styles.statusBadge} ${product.stock === 0 ? styles.statusLow :
                                            product.stock < 20 ? styles.statusLow :
                                                styles.statusActive
                                            }`} style={{
                                                backgroundColor: product.stock === 0 ? '#fee2e2' : undefined,
                                                color: product.stock === 0 ? '#991b1b' : undefined,
                                            }}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td>
                                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af' }}>
                                            <MoreVertical size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
