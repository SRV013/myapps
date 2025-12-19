import React, { useState, useMemo } from 'react';
import { FileText, CheckCircle, Activity, ShoppingBag, Truck } from 'lucide-react';
import SupplierSelector from '../../../components/dashboard/SupplierSelector';
import styles from './DashboardOrders.module.css'; // Reusing styles

const DashboardPurchases = () => {
    // Mock Data
    const suppliers = [
        { id: 1, name: "Distribuidora Tech S.A." },
        { id: 2, name: "Importadora Global" },
        { id: 3, name: "Electro Partes Arg" }
    ];

    const allTransactions = [
        { id: 201, date: '2023-11-10', supplierId: 1, supplier: 'Distribuidora Tech S.A.', type: 'invoice', description: 'Factura A-0001-00001234', amount: 500000 },
        { id: 202, date: '2023-11-25', supplierId: 1, supplier: 'Distribuidora Tech S.A.', type: 'payment', description: 'Pago Transferencia', amount: 200000 },
        { id: 203, date: '2023-12-01', supplierId: 2, supplier: 'Importadora Global', type: 'invoice', description: 'Factura A-0005-99887766', amount: 1200000 },
        { id: 204, date: '2023-12-05', supplierId: 1, supplier: 'Distribuidora Tech S.A.', type: 'invoice', description: 'Factura A-0001-00001255', amount: 300000 },
        { id: 205, date: '2023-12-10', supplierId: 1, supplier: 'Distribuidora Tech S.A.', type: 'payment', description: 'Pago Cheque', amount: 600000 },
        { id: 206, date: '2023-12-15', supplierId: 3, supplier: 'Electro Partes Arg', type: 'invoice', description: 'Factura C-0002-11223344', amount: 150000 }
    ];

    const [selectedSupplier, setSelectedSupplier] = useState(null);
    const [listSearch, setListSearch] = useState('');
    const [listTypeFilter, setListTypeFilter] = useState('all');

    // 1. Account Statistics
    const accountStats = useMemo(() => {
        if (!selectedSupplier) return null;

        const supplierTxs = allTransactions.filter(tx => tx.supplierId === selectedSupplier.id);
        const invoices = supplierTxs.filter(tx => tx.type === 'invoice');
        const payments = supplierTxs.filter(tx => tx.type === 'payment');

        const totalInvoiced = invoices.reduce((acc, curr) => acc + curr.amount, 0);
        const totalPaid = payments.reduce((acc, curr) => acc + curr.amount, 0);
        const balance = totalInvoiced - totalPaid; // Positive means we owe

        let lastDate = 'N/A';
        if (supplierTxs.length > 0) {
            const sorted = [...supplierTxs].sort((a, b) => new Date(b.date) - new Date(a.date));
            lastDate = sorted[0].date;
        }

        return {
            totalInvoiced,
            totalPaid,
            balance,
            invoiceCount: invoices.length,
            paymentCount: payments.length,
            lastActivity: lastDate
        };
    }, [selectedSupplier]);

    // 2. Filtered List
    const filteredList = useMemo(() => {
        if (!selectedSupplier) return [];

        return allTransactions.filter(tx => {
            const isSupplier = tx.supplierId === selectedSupplier.id;
            if (!isSupplier) return false;

            const matchesSearch = listSearch === '' ||
                tx.description.toLowerCase().includes(listSearch.toLowerCase()) ||
                tx.date.includes(listSearch);

            const matchesType = listTypeFilter === 'all' || tx.type === listTypeFilter;

            return matchesSearch && matchesType;
        }).sort((a, b) => new Date(b.date) - new Date(a.date));
    }, [selectedSupplier, listSearch, listTypeFilter]);


    return (
        <div className={styles.container}>
            {/* 1. Header & Selection */}
            <div className={styles.topSection}>
                <h2 className={styles.pageTitle} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Truck size={24} /> Cuenta Corriente Proveedores
                </h2>
                <div className={styles.selectorContainer}>
                    <SupplierSelector
                        suppliers={suppliers}
                        value={selectedSupplier}
                        onChange={setSelectedSupplier}
                        placeholder="Buscar proveedor..."
                    />
                </div>
            </div>

            {/* 2. Stats Grid */}
            {selectedSupplier && accountStats && (
                <div className={styles.statsGrid}>
                    {/* Balance */}
                    <div className={styles.statCard} style={{ '--accent-color': accountStats.balance > 0 ? '#ef4444' : '#10b981' }}>
                        <span className={styles.statLabel}>Saldo Pendiente</span>
                        <div className={`${styles.statValue} ${accountStats.balance > 0 ? styles.balancePositive : styles.balanceNegative}`}>
                            ${accountStats.balance.toLocaleString()}
                        </div>
                        <span className={styles.statDetail}>
                            {accountStats.balance > 0 ? 'Deuda a pagar' : 'Saldo a favor'}
                        </span>
                    </div>

                    {/* Purchases Stats */}
                    <div className={styles.statCard} style={{ '--accent-color': '#f59e0b' }}>
                        <span className={styles.statLabel}>Total Compras</span>
                        <div className={styles.statValue}>${accountStats.totalInvoiced.toLocaleString()}</div>
                        <span className={styles.statDetail}>
                            {accountStats.invoiceCount} facturas recibidas
                        </span>
                    </div>

                    {/* Payments Stats */}
                    <div className={styles.statCard} style={{ '--accent-color': '#10b981' }}>
                        <span className={styles.statLabel}>Pagos Realizados</span>
                        <div className={styles.statValue}>${accountStats.totalPaid.toLocaleString()}</div>
                        <span className={styles.statDetail}>
                            {accountStats.paymentCount} pagos registrados
                        </span>
                    </div>

                    <div className={styles.statCard} style={{ '--accent-color': '#6366f1' }}>
                        <span className={styles.statLabel}>Última Actividad</span>
                        <div className={styles.statValue} style={{ fontSize: '1.5rem' }}>{accountStats.lastActivity}</div>
                        <span className={styles.statDetail}>Fecha del último movimiento</span>
                    </div>
                </div>
            )}

            {/* 3. List */}
            {selectedSupplier && (
                <div className={styles.listContainer}>
                    <div className={styles.listHeader}>
                        <div className={styles.listTitle}>Historial de Movimientos</div>
                        <div className={styles.secondaryFilters}>
                            <select
                                className={styles.filterSelect}
                                value={listTypeFilter}
                                onChange={(e) => setListTypeFilter(e.target.value)}
                            >
                                <option value="all">Todos los movimientos</option>
                                <option value="invoice">Facturas</option>
                                <option value="payment">Pagos</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Buscar..."
                                className={styles.filterInput}
                                value={listSearch}
                                onChange={(e) => setListSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Descripción</th>
                                    <th>Tipo</th>
                                    <th>Monto</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredList.map(tx => (
                                    <tr key={tx.id}>
                                        <td>{tx.date}</td>
                                        <td>{tx.description}</td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                {tx.type === 'invoice' ?
                                                    <ShoppingBag size={16} color="#f59e0b" /> :
                                                    <CheckCircle size={16} color="#10b981" />
                                                }
                                                {tx.type === 'invoice' ? 'Factura' : 'Pago'}
                                            </div>
                                        </td>
                                        <td style={{ fontWeight: 600, color: tx.type === 'invoice' ? '#ef4444' : '#10b981' }}>
                                            {tx.type === 'invoice' ? '+' : '-'}${tx.amount.toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                                {filteredList.length === 0 && (
                                    <tr>
                                        <td colSpan={4} style={{ textAlign: 'center', padding: '2rem', color: '#9ca3af' }}>
                                            No se encontraron movimientos
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {!selectedSupplier && (
                <div className={styles.emptyState}>
                    <Truck size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <h3>Seleccione un proveedor</h3>
                    <p>Para ver el estado de cuenta y movimientos de compras.</p>
                </div>
            )}
        </div>
    );
};

export default DashboardPurchases;
