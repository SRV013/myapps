import React, { useState } from 'react';
import { Wallet, Building, Banknote, ArrowUpRight, ArrowDownRight, Filter, Download, Plus } from 'lucide-react';
import styles from './DashboardCash.module.css';

const DashboardCash = () => {
    // Dummy Data
    const [balances] = useState({
        cash: 1250000.00,
        bank: 5400000.00,
        checks: 850000.00
    });

    const [movements] = useState([
        { id: 1, date: "2025-12-18", concept: "Venta Mostrador #1024", type: "income", amount: 45000.00, account: "Caja Principal", status: "completed" },
        { id: 2, date: "2025-12-18", concept: "Pago Proveedor Elec. S.A.", type: "expense", amount: 125000.00, account: "Banco Galicia", status: "completed" },
        { id: 3, date: "2025-12-17", concept: "Retiro de Socio", type: "expense", amount: 50000.00, account: "Caja Principal", status: "completed" },
        { id: 4, date: "2025-12-17", concept: "Cobro Cheque #5542", type: "income", amount: 120000.00, account: "Cheques", status: "pending" },
        { id: 5, date: "2025-12-16", concept: "Venta Web #8993", type: "income", amount: 89000.00, account: "Banco Galicia", status: "completed" },
    ]);

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS'
        }).format(value);
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Caja y Saldos</h2>
                <div className={styles.actions}>
                    <button className={styles.actionBtn}>
                        <Download size={18} /> Exportar
                    </button>
                    <button className={`${styles.actionBtn} ${styles.primary}`}>
                        <Plus size={18} /> Nuevo Movimiento
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div className={styles.cardsGrid}>
                {/* Cash */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardLabel}>Efectivo Disponible</span>
                        <div className={`${styles.cardIcon} ${styles.cash}`}>
                            <Wallet size={20} />
                        </div>
                    </div>
                    <div className={styles.cardValue}>{formatCurrency(balances.cash)}</div>
                    <div className={styles.cardSubtext}>Caja Principal + Caja Chica</div>
                </div>

                {/* Bank */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardLabel}>Bancos</span>
                        <div className={`${styles.cardIcon} ${styles.bank}`}>
                            <Building size={20} />
                        </div>
                    </div>
                    <div className={styles.cardValue}>{formatCurrency(balances.bank)}</div>
                    <div className={styles.cardSubtext}>Cuenta Corriente + Ahorro</div>
                </div>

                {/* Checks */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardLabel}>Cheques en Cartera</span>
                        <div className={`${styles.cardIcon} ${styles.check}`}>
                            <Banknote size={20} />
                        </div>
                    </div>
                    <div className={styles.cardValue}>{formatCurrency(balances.checks)}</div>
                    <div className={styles.cardSubtext}>3 Cheques pendientes de cobro</div>
                </div>

                {/* Total */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <span className={styles.cardLabel}>Total Global</span>
                        <div className={`${styles.cardIcon} ${styles.total}`}>
                            <ArrowUpRight size={20} />
                        </div>
                    </div>
                    <div className={styles.cardValue}>
                        {formatCurrency(balances.cash + balances.bank + balances.balances)}
                    </div>
                    <div className={styles.cardSubtext}>Activos Líquidos Totales</div>
                </div>
            </div>

            {/* Recent Movements */}
            <div className={styles.movementsSection}>
                <div className={styles.sectionHeader}>
                    <h3 className={styles.sectionTitle}>Últimos Movimientos</h3>
                    <button className={styles.actionBtn} style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>
                        <Filter size={14} /> Filtrar
                    </button>
                </div>
                <div className={styles.tableContainer}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Concepto</th>
                                <th>Cuenta</th>
                                <th>Estado</th>
                                <th style={{ textAlign: 'right' }}>Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            {movements.map(mov => (
                                <tr key={mov.id}>
                                    <td>{mov.date}</td>
                                    <td>
                                        <div style={{ fontWeight: 500 }}>{mov.concept}</div>
                                    </td>
                                    <td>{mov.account}</td>
                                    <td>
                                        <span className={`${styles.statusBadge} ${mov.status === 'completed' ? styles.statusCompleted : styles.statusPending}`}>
                                            {mov.status === 'completed' ? 'Completado' : 'Pendiente'}
                                        </span>
                                    </td>
                                    <td style={{ textAlign: 'right' }}>
                                        <span className={`${styles.amount} ${mov.type === 'income' ? styles.income : styles.expense}`}>
                                            {mov.type === 'income' ? '+' : '-'}{formatCurrency(mov.amount)}
                                        </span>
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

export default DashboardCash;
