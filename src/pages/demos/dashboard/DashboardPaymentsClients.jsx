import React, { useState } from 'react';
import { Search, Plus, Filter, Download, ArrowLeft, Users, CheckCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import styles from './DashboardPayments.module.css';

const DashboardPaymentsClients = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    // Dummy Collections Data
    const collections = [
        { id: 1, date: '2023-12-19', entity: 'Juan Pérez', type: 'Efectivo', reference: '-', amount: 120.00, status: 'completed' },
        { id: 2, date: '2023-12-19', entity: 'María Garcia', type: 'Tarjeta Crédito', reference: 'VISA-4421', amount: 450.00, status: 'completed' },
        { id: 3, date: '2023-12-18', entity: 'Ana Martínez', type: 'Transferencia', reference: 'TRF-1123', amount: 1500.00, status: 'pending' },
    ];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => navigate('/demos/dashboard-ecommerce/pagos')} className={styles.backBtn}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 className={styles.title}>Cobranzas de Clientes</h1>
                        <p className={styles.subtitle}>Gestiona tus cuentas por cobrar</p>
                    </div>
                </div>
                <div className={styles.headerActions}>
                    <Button variant="outline" icon={Download}>Exportar</Button>
                    <Button icon={Plus}>Nuevo Cobro</Button>
                </div>
            </div>

            <div className={styles.toolbar}>
                <div className={styles.searchBar}>
                    <Search size={20} color="var(--dash-nav-text)" />
                    <input
                        type="text"
                        placeholder="Buscar cliente..."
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
                            <th>Cliente</th>
                            <th>Método</th>
                            <th>Referencia</th>
                            <th>Estado</th>
                            <th style={{ textAlign: 'right' }}>Monto</th>
                        </tr>
                    </thead>
                    <tbody>
                        {collections.map(item => (
                            <tr key={item.id}>
                                <td>{item.date}</td>
                                <td>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        <div style={{ padding: '4px', borderRadius: '4px', background: '#ecfdf5', color: '#10b981' }}><Users size={14} /></div>
                                        <span className={styles.entityName}>{item.entity}</span>
                                    </div>
                                </td>
                                <td><span className={styles.badge}>{item.type}</span></td>
                                <td style={{ fontFamily: 'monospace' }}>{item.reference}</td>
                                <td>
                                    {item.status === 'completed' ? (
                                        <span className={`${styles.statusBadge} ${styles.success}`}>
                                            <CheckCircle size={12} /> Completado
                                        </span>
                                    ) : (
                                        <span className={`${styles.statusBadge} ${styles.pending}`}>
                                            <Clock size={12} /> Pendiente
                                        </span>
                                    )}
                                </td>
                                <td style={{ textAlign: 'right', fontWeight: 600 }}>${item.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardPaymentsClients;
