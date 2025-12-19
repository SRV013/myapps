import React, { useState, useMemo } from 'react';
import { Search, Filter, FileText, CheckCircle, Calendar, DollarSign, Activity } from 'lucide-react';
import ClientSelector from '../../../components/dashboard/ClientSelector';
import styles from './DashboardOrders.module.css';

const DashboardOrders = () => {
    // Mock Data
    const clients = [
        { id: 1, name: "Juan Pérez" },
        { id: 2, name: "María González" },
        { id: 3, name: "Empresa ABC" }
    ];

    const allTransactions = [
        { id: 101, date: '2023-11-15', client: 'Juan Pérez', clientId: 1, type: 'invoice', description: 'Venta #001', amount: 154000, status: 'paid' },
        { id: 102, date: '2023-11-20', client: 'Juan Pérez', clientId: 1, type: 'payment', description: 'Pago Cuenta', amount: 54000, method: 'Transferencia' },
        { id: 103, date: '2023-12-05', client: 'María González', clientId: 2, type: 'invoice', description: 'Venta #002', amount: 89000, status: 'pending' },
        { id: 104, date: '2023-12-10', client: 'Juan Pérez', clientId: 1, type: 'payment', description: 'Pago Efectivo', amount: 100000, method: 'Efectivo' },
        { id: 105, date: '2023-12-12', client: 'Empresa ABC', clientId: 3, type: 'invoice', description: 'Venta #003', amount: 250000, status: 'pending' },
        { id: 106, date: '2023-12-14', client: 'María González', clientId: 2, type: 'payment', description: 'Pago Parcial', amount: 40000, method: 'QR' }
    ];

    const [selectedClient, setSelectedClient] = useState(null);
    const [listSearch, setListSearch] = useState('');
    const [listTypeFilter, setListTypeFilter] = useState('all'); // all, invoice, payment

    // 1. Account Statistics (Only if client selected)
    const accountStats = useMemo(() => {
        if (!selectedClient) return null;

        const clientTxs = allTransactions.filter(tx => tx.clientId === selectedClient.id);
        const invoices = clientTxs.filter(tx => tx.type === 'invoice');
        const payments = clientTxs.filter(tx => tx.type === 'payment');

        const totalInvoiced = invoices.reduce((acc, curr) => acc + curr.amount, 0);
        const totalPaid = payments.reduce((acc, curr) => acc + curr.amount, 0);
        const balance = totalInvoiced - totalPaid; // Positive means debt

        // Find last activity
        let lastDate = 'N/A';
        if (clientTxs.length > 0) {
            // Sort to find latest
            const sorted = [...clientTxs].sort((a, b) => new Date(b.date) - new Date(a.date));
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
    }, [selectedClient]);

    // 2. Filtered List for Table
    const filteredList = useMemo(() => {
        if (!selectedClient) return [];

        return allTransactions.filter(tx => {
            const isClient = tx.clientId === selectedClient.id;
            if (!isClient) return false;

            const matchesSearch = listSearch === '' ||
                tx.description.toLowerCase().includes(listSearch.toLowerCase()) ||
                tx.date.includes(listSearch);

            const matchesType = listTypeFilter === 'all' || tx.type === listTypeFilter;

            return matchesSearch && matchesType;
        }).sort((a, b) => new Date(b.date) - new Date(a.date)); // Newest first
    }, [selectedClient, listSearch, listTypeFilter]);


    return (
        <div className={styles.container}>
            {/* 1. Header & Client Selection */}
            <div className={styles.topSection}>
                <h2 className={styles.pageTitle}>Estado de Cuenta y Historial</h2>
                <div className={styles.selectorContainer}>
                    <ClientSelector
                        clients={clients}
                        value={selectedClient}
                        onChange={setSelectedClient}
                        placeholder="Buscar cliente para ver cuenta..."
                    />
                </div>
            </div>

            {/* 2. Account Stats Grid (Only if client selected) */}
            {selectedClient && accountStats && (
                <div className={styles.statsGrid}>
                    {/* Balance Card */}
                    <div className={styles.statCard} style={{ '--accent-color': accountStats.balance > 0 ? '#ef4444' : '#10b981' }}>
                        <span className={styles.statLabel}>Saldo Actual</span>
                        <div className={`${styles.statValue} ${accountStats.balance > 0 ? styles.balancePositive : styles.balanceNegative}`}>
                            ${accountStats.balance.toLocaleString()}
                        </div>
                        <span className={styles.statDetail}>
                            {accountStats.balance > 0 ? 'Cliente debe' : 'Saldo a favor'}
                        </span>
                    </div>

                    {/* Sales Stats */}
                    <div className={styles.statCard} style={{ '--accent-color': '#3b82f6' }}>
                        <span className={styles.statLabel}>Total Compras</span>
                        <div className={styles.statValue}>${accountStats.totalInvoiced.toLocaleString()}</div>
                        <span className={styles.statDetail}>
                            {accountStats.invoiceCount} operaciones registradas
                        </span>
                    </div>

                    {/* Payments Stats */}
                    <div className={styles.statCard} style={{ '--accent-color': '#10b981' }}>
                        <span className={styles.statLabel}>Total Pagado</span>
                        <div className={styles.statValue}>${accountStats.totalPaid.toLocaleString()}</div>
                        <span className={styles.statDetail}>
                            {accountStats.paymentCount} pagos registrados
                        </span>
                    </div>

                    {/* Activity Stats */}
                    <div className={styles.statCard} style={{ '--accent-color': '#6366f1' }}>
                        <span className={styles.statLabel}>Última Actividad</span>
                        <div className={styles.statValue} style={{ fontSize: '1.5rem' }}>{accountStats.lastActivity}</div>
                        <span className={styles.statDetail}>Fecha del último movimiento</span>
                    </div>
                </div>
            )}

            {/* 3. Filtered Transaction List */}
            {selectedClient && (
                <div className={styles.listContainer}>
                    <div className={styles.listHeader}>
                        <div className={styles.listTitle}>Movimientos</div>
                        <div className={styles.secondaryFilters}>
                            <select
                                className={styles.filterSelect}
                                value={listTypeFilter}
                                onChange={(e) => setListTypeFilter(e.target.value)}
                            >
                                <option value="all">Todos los movimientos</option>
                                <option value="invoice">Solo Ventas</option>
                                <option value="payment">Solo Pagos</option>
                            </select>
                            <input
                                type="text"
                                placeholder="Buscar en lista..."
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
                                                    <FileText size={16} color="#ef4444" /> :
                                                    <CheckCircle size={16} color="#10b981" />
                                                }
                                                {tx.type === 'invoice' ? 'Venta' : 'Pago'}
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
                                            No se encontraron movimientos con los filtros actuales
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Empty State Suggestion */}
            {!selectedClient && (
                <div className={styles.emptyState}>
                    <Activity size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <h3>Seleccione un cliente</h3>
                    <p>Para ver el estado de cuenta y el historial de movimientos, primero debe seleccionar un cliente.</p>
                </div>
            )}
        </div>
    );
};

export default DashboardOrders;
