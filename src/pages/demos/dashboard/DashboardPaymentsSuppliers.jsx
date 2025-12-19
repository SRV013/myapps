import React, { useState } from 'react';
import { Search, Plus, Filter, Download, ArrowLeft, Truck, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import styles from './DashboardPayments.module.css';

const DashboardPaymentsSuppliers = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    // Dummy Payments Data
    const payments = [
        { id: 1, date: '2023-12-19', entity: 'Distribuidora Tech S.A.', type: 'Transferencia', reference: 'TRF-88291', amount: 15400.00, status: 'completed' },
        { id: 2, date: '2023-12-18', entity: 'Importadora Global S.R.L.', type: 'Cheque', reference: 'CHQ-9921', amount: 8500.50, status: 'pending' },
        { id: 3, date: '2023-12-15', entity: 'Electro Partes Arg', type: 'Efectivo', reference: '-', amount: 3200.00, status: 'completed' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => navigate('/demos/dashboard-ecommerce/pagos')} className={styles.backBtn}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className={styles.title}>Pagos a Proveedores</h1>
                        <p className={styles.subtitle}>Gestiona tus cuentas por pagar</p>
                    </div>
                </div>
                <div className={styles.headerActions}>
                    <Button variant="outline" icon={Download}>Exportar</Button>
                    <Button icon={Plus}>Nuevo Pago</Button>
                </div>
            </div>

            <div className={styles.toolbar}>
                <div className={styles.searchBar}>
                    <Search size={20} color="var(--dash-nav-text)" />
                    <input
                        type="text"
                        placeholder="Buscar proveedor o comprobante..."
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Proveedor</th>
                            <th>Método</th>
                            <th>Referencia</th>
                            <th>Estado</th>
                            <th style={{ textAlign: 'right' }}>Monto</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.map(payment => (
                            <tr key={payment.id}>
                                <td>{payment.date}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ padding: '4px', borderRadius: '4px', background: '#fffbeb', color: '#f59e0b' }}><Truck size={14} /></div>
                                        <span className={styles.entityName}>{payment.entity}</span>
                                    </div>
                                </td>
                                <td><span className={styles.badge}>{payment.type}</span></td>
                                <td style={{ fontFamily: 'monospace' }}>{payment.reference}</td>
                                <td>
                                    {payment.status === 'completed' ? (
                                        <span className={`${styles.statusBadge} ${styles.success}`}>
                                            <CheckCircle size={12} /> Completado
                                        </span>
                                    ) : (
                                        <span className={`${styles.statusBadge} ${styles.pending}`}>
                                            <Clock size={12} /> Pendiente
                                        </span>
                                    )}
                                </td>
                                <td style={{ textAlign: 'right', fontWeight: 600 }}>${payment.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardPaymentsSuppliers;
