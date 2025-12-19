import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Package, ShoppingCart, CreditCard, Activity } from 'lucide-react';
import styles from './DashboardStats.module.css';

const DashboardStats = () => {
    // Dummy Data
    const financialStats = {
        sales: { value: 124500, trend: 15.2, label: 'Ventas Totales' },
        purchases: { value: 45200, trend: -5.4, label: 'Compras Totales' },
        profit: { value: 79300, trend: 12.5, label: 'Ganancia Neta' },
        stockValue: { value: 32000, trend: 2.1, label: 'Valor de Stock' }
    };

    const topProducts = [
        { name: 'Auriculares Wireless', sales: 450, percentage: 80 },
        { name: 'Smart Watch S5', sales: 320, percentage: 65 },
        { name: 'Laptop Pro 15', sales: 150, percentage: 40 },
        { name: 'Monitor 4K', sales: 90, percentage: 25 },
    ];

    const categoryPerformance = [
        { name: 'Electrónica', value: 65, color: '#2563eb' },
        { name: 'Accesorios', value: 45, color: '#10b981' },
        { name: 'Periféricos', value: 30, color: '#f59e0b' },
        { name: 'Otros', value: 15, color: '#6b7280' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Estadísticas Generales</h2>
                <p className={styles.subtitle}>Resumen financiero y de inventario del último mes.</p>
            </div>

            {/* KPI Overview */}
            <div className={styles.kpiGrid}>
                {/* Sales */}
                <div className={styles.kpiCard}>
                    <div className={styles.kpiHeader}>
                        <span className={styles.kpiLabel}>Ingresos por Ventas</span>
                        <div className={styles.kpiIcon} style={{ background: '#dbeafe', color: '#2563eb' }}>
                            <DollarSign size={20} />
                        </div>
                    </div>
                    <div className={styles.kpiValue}>${financialStats.sales.value.toLocaleString()}</div>
                    <div className={`${styles.kpiTrend} ${styles.trendUp}`}>
                        <TrendingUp size={16} />
                        <span>{financialStats.sales.trend}% vs mes anterior</span>
                    </div>
                </div>

                {/* Purchases */}
                <div className={styles.kpiCard}>
                    <div className={styles.kpiHeader}>
                        <span className={styles.kpiLabel}>Gastos en Compras</span>
                        <div className={styles.kpiIcon} style={{ background: '#fee2e2', color: '#ef4444' }}>
                            <CreditCard size={20} />
                        </div>
                    </div>
                    <div className={styles.kpiValue}>-${financialStats.purchases.value.toLocaleString()}</div>
                    <div className={`${styles.kpiTrend} ${styles.trendDown}`}>
                        <TrendingDown size={16} />
                        <span>{Math.abs(financialStats.purchases.trend)}% ahorro vs mes anterior</span>
                    </div>
                </div>

                {/* Profit */}
                <div className={styles.kpiCard}>
                    <div className={styles.kpiHeader}>
                        <span className={styles.kpiLabel}>Ganancia Neta</span>
                        <div className={styles.kpiIcon} style={{ background: '#d1fae5', color: '#059669' }}>
                            <Activity size={20} />
                        </div>
                    </div>
                    <div className={styles.kpiValue}>${financialStats.profit.value.toLocaleString()}</div>
                    <div className={`${styles.kpiTrend} ${styles.trendUp}`}>
                        <TrendingUp size={16} />
                        <span>Muy saludable</span>
                    </div>
                </div>

                {/* Stock Value */}
                <div className={styles.kpiCard}>
                    <div className={styles.kpiHeader}>
                        <span className={styles.kpiLabel}>Valoración de Stock</span>
                        <div className={styles.kpiIcon} style={{ background: '#fef3c7', color: '#d97706' }}>
                            <Package size={20} />
                        </div>
                    </div>
                    <div className={styles.kpiValue}>${financialStats.stockValue.value.toLocaleString()}</div>
                    <div className={styles.kpiTrend} style={{ color: 'var(--dash-nav-text)' }}>
                        <span>Aprox. 320 ítems</span>
                    </div>
                </div>
            </div>

            {/* Detailed Charts Row */}
            <div className={styles.sectionsGrid}>
                {/* Top Products */}
                <div className={styles.sectionCard}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>Productos Más Vendidos</h3>
                        <ShoppingCart size={18} color="var(--dash-nav-text)" />
                    </div>
                    <div className={styles.cardContent}>
                        {topProducts.map((product, index) => (
                            <div key={index}>
                                <div className={styles.statRow}>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--dash-text)' }}>{product.name}</span>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--dash-nav-text)' }}>{product.sales} un.</span>
                                </div>
                                <div className={styles.statBarContainer}>
                                    <div
                                        className={styles.statBar}
                                        style={{ width: `${product.percentage}%`, backgroundColor: '#3b82f6' }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Categories */}
                <div className={styles.sectionCard}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>Rendimiento por Categoría</h3>
                        <Package size={18} color="var(--dash-nav-text)" />
                    </div>
                    <div className={styles.cardContent}>
                        {categoryPerformance.map((cat, index) => (
                            <div key={index}>
                                <div className={styles.statRow}>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--dash-text)' }}>{cat.name}</span>
                                    <span style={{ fontSize: '0.875rem', color: 'var(--dash-nav-text)' }}>{cat.value}% vol</span>
                                </div>
                                <div className={styles.statBarContainer}>
                                    <div
                                        className={styles.statBar}
                                        style={{ width: `${cat.value}%`, backgroundColor: cat.color }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardStats;
