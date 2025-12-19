import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, X, User, MapPin, FileText, CheckCircle, Phone, Mail } from 'lucide-react';
import Button from '../../../components/ui/Button';
import styles from './DashboardClients.module.css';

const DashboardClients = () => {
    // Dummy Data
    const [clients, setClients] = useState([
        {
            id: 1,
            name: "Juan Pérez",
            businessName: "Juan Pérez S.A.",
            email: "juan@example.com",
            phone: "+54 9 11 1234-5678",
            address: "Av. Corrientes 1234",
            city: "CABA",
            province: "Buenos Aires",
            zip: "1041",
            cuit: "20-12345678-9",
            taxCondition: "Responsable Inscripto",
            status: "active"
        },
        {
            id: 2,
            name: "María González",
            businessName: "MG Consultores",
            email: "maria@example.com",
            phone: "+54 9 11 9876-5432",
            address: "Calle Falsa 123",
            city: "Rosario",
            province: "Santa Fe",
            zip: "2000",
            cuit: "27-98765432-1",
            taxCondition: "Monotributista",
            status: "active"
        },
        // Add more dummy if needed
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);

    // Account Panel State
    const [isAccountPanelOpen, setIsAccountPanelOpen] = useState(false);
    const [accountData, setAccountData] = useState({ client: null, transactions: [], balance: 0 });
    const [expandedTxId, setExpandedTxId] = useState(null);

    // Form State
    const initialForm = {
        name: '', businessName: '', email: '', phone: '',
        address: '', city: '', province: '', zip: '',
        cuit: '', taxCondition: 'Consumidor Final'
    };
    const [formData, setFormData] = useState(initialForm);

    // Derived State
    const filteredClients = useMemo(() => {
        return clients.filter(c =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            c.email.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [clients, searchQuery]);

    const stats = useMemo(() => {
        return {
            total: clients.length,
            active: clients.filter(c => c.status === 'active').length,
            new: clients.filter(c => c.id > 2).length // Mock logic for new clients
        };
    }, [clients]);

    // Handlers
    const handleOpenPanel = (client = null) => {
        if (client) {
            setEditingClient(client);
            setFormData(client);
        } else {
            setEditingClient(null);
            setFormData(initialForm);
        }
        setIsPanelOpen(true);
    };

    const handleClosePanel = () => {
        setIsPanelOpen(false);
        setEditingClient(null);
        setFormData(initialForm);
    };

    const handleOpenAccount = (client) => {
        // Generate Dummy Transactions
        const txs = [
            { id: 101, type: 'invoice', date: '2023-11-15', amount: 154000, description: 'Factura A-0001-00000123', items: [{ desc: 'Servicio de Consultoría', qty: 1, price: 154000 }] },
            { id: 102, type: 'payment', date: '2023-11-20', amount: 54000, description: 'Recibo X-0001-00000045', method: 'Transferencia Bancaria' },
            { id: 103, type: 'invoice', date: '2023-12-05', amount: 89000, description: 'Factura A-0001-00000156', items: [{ desc: 'Mantenimiento Mensual', qty: 1, price: 89000 }] },
            { id: 104, type: 'payment', date: '2023-12-10', amount: 100000, description: 'Recibo X-0001-00000052', method: 'Efectivo' },
        ];

        // Calculate Balance
        // Invoice adds to debt (positive balance context usually means debt in AR? Or negative? Let's assume Positive = Debt/Asset for company)
        // Usually: Invoice = Positive (Client owes us), Payment = Negative (Reduces balance).
        let bal = 0;
        const processedTxs = txs.map(tx => {
            if (tx.type === 'invoice') bal += tx.amount;
            else bal -= tx.amount;
            return { ...tx, balanceSnapshot: bal }; // Running balance
        }).reverse(); // Show newest first

        setAccountData({
            client,
            transactions: processedTxs,
            balance: bal
        });
        setIsAccountPanelOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingClient) {
            // Update
            setClients(prev => prev.map(c => c.id === editingClient.id ? { ...formData, id: c.id } : c));
        } else {
            // Create
            const newClient = {
                ...formData,
                id: Math.max(...clients.map(c => c.id), 0) + 1,
                status: 'active'
            };
            setClients(prev => [...prev, newClient]);
        }
        handleClosePanel();
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Está seguro de eliminar este cliente?')) {
            setClients(prev => prev.filter(c => c.id !== id));
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className={styles.container}>
            {/* Stats Header */}
            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Total Clientes</h3>
                    <div className={styles.statValue}>{stats.total}</div>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Clientes Activos</h3>
                    <div className={styles.statValue} style={{ color: '#10b981' }}>{stats.active}</div>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Nuevos este mes</h3>
                    <div className={styles.statValue} style={{ color: '#3b82f6' }}>+{stats.new}</div>
                </div>
            </div>

            <div className={styles.listSection}>
                <div className={styles.controls}>
                    <div className={styles.searchWrapper}>
                        <Search color="#9ca3af" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar por nombre, empresa, email..."
                            className={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button onClick={() => handleOpenPanel()}>
                        <Plus size={20} style={{ marginRight: '0.5rem' }} /> Nuevo Cliente
                    </Button>
                </div>

                <div className={styles.tableContainer}>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Nombre / Razón Social</th>
                                    <th>Contacto</th>
                                    <th>Ubicación</th>
                                    <th>Condición Fiscal</th>
                                    <th style={{ textAlign: 'right' }}>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredClients.map(client => (
                                    <tr key={client.id}>
                                        <td>
                                            <div style={{ fontWeight: 600 }}>{client.name}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>{client.businessName}</div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                <Mail size={12} /> {client.email}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>
                                                <Phone size={12} /> {client.phone}
                                            </div>
                                        </td>
                                        <td>
                                            <div>{client.city}, {client.province}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>{client.address}</div>
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: 500 }}>{client.taxCondition}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>{client.cuit}</div>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            <button className={styles.actionBtn} onClick={() => handleOpenAccount(client)} title="Ver Cuenta Corriente">
                                                <FileText size={16} />
                                            </button>
                                            <button className={styles.actionBtn} onClick={() => handleOpenPanel(client)} title="Editar Cliente">
                                                <Edit2 size={16} />
                                            </button>
                                            <button className={`${styles.actionBtn} ${styles.delete}`} onClick={() => handleDelete(client.id)} title="Eliminar">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Slide-over Form Panel */}
            <div className={`${styles.overlay} ${isPanelOpen ? styles.open : ''}`} onClick={handleClosePanel}></div>
            <div className={`${styles.formPanel} ${isPanelOpen ? styles.open : ''}`}>
                <div className={styles.panelHeader}>
                    <h3 className={styles.panelTitle}>
                        {editingClient ? 'Editar Cliente' : 'Nuevo Cliente'}
                    </h3>
                    <button className={styles.closeBtn} onClick={handleClosePanel}>
                        <X size={24} />
                    </button>
                </div>

                <form className={styles.formContent} onSubmit={handleSubmit}>
                    {/* Basic Info */}
                    <div className={styles.formSection}>
                        <div className={styles.sectionHeader}>
                            <User size={18} /> Información Básica
                        </div>
                        <div className={styles.formGrid}>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Nombre Completo *</label>
                                <input required name="name" value={formData.name} onChange={handleChange} className={styles.input} />
                            </div>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Razón Social</label>
                                <input name="businessName" value={formData.businessName} onChange={handleChange} className={styles.input} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Email</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} className={styles.input} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Teléfono</label>
                                <input name="phone" value={formData.phone} onChange={handleChange} className={styles.input} />
                            </div>
                        </div>
                    </div>

                    {/* Address */}
                    <div className={styles.formSection}>
                        <div className={styles.sectionHeader}>
                            <MapPin size={18} /> Domicilio
                        </div>
                        <div className={styles.formGrid}>
                            <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                                <label className={styles.label}>Dirección</label>
                                <input name="address" value={formData.address} onChange={handleChange} className={styles.input} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Ciudad</label>
                                <input name="city" value={formData.city} onChange={handleChange} className={styles.input} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Provincia</label>
                                <input name="province" value={formData.province} onChange={handleChange} className={styles.input} />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Código Postal</label>
                                <input name="zip" value={formData.zip} onChange={handleChange} className={styles.input} />
                            </div>
                        </div>
                    </div>

                    {/* Fiscal Data */}
                    <div className={styles.formSection}>
                        <div className={styles.sectionHeader}>
                            <FileText size={18} /> Datos Fiscales
                        </div>
                        <div className={styles.formGrid}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>CUIT</label>
                                <input name="cuit" value={formData.cuit} onChange={handleChange} className={styles.input} placeholder="XX-XXXXXXXX-X" />
                            </div>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Condición Fiscal</label>
                                <select name="taxCondition" value={formData.taxCondition} onChange={handleChange} className={styles.input}>
                                    <option value="Consumidor Final">Consumidor Final</option>
                                    <option value="Responsable Inscripto">Responsable Inscripto</option>
                                    <option value="Monotributista">Monotributista</option>
                                    <option value="Exento">Exento</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Hidden submit button to allow Enter key submission */}
                    <button type="submit" style={{ display: 'none' }}></button>
                </form>

                <div className={styles.panelFooter}>
                    <button type="button" className={styles.cancelBtn} onClick={handleClosePanel}>Cancelar</button>
                    <Button onClick={handleSubmit}>
                        {editingClient ? 'Guardar Cambios' : 'Crear Cliente'}
                    </Button>
                </div>
            </div>
            {/* Account Panel */}
            <div className={`${styles.overlay} ${isAccountPanelOpen ? styles.open : ''}`} onClick={() => setIsAccountPanelOpen(false)}></div>
            <div className={`${styles.formPanel} ${isAccountPanelOpen ? styles.open : ''}`} style={{ width: '600px', maxWidth: '100%' }}>
                <div className={styles.panelHeader}>
                    <h3 className={styles.panelTitle}>
                        Cuenta Corriente
                    </h3>
                    <button className={styles.closeBtn} onClick={() => setIsAccountPanelOpen(false)}>
                        <X size={24} />
                    </button>
                </div>

                {accountData.client && (
                    <div className={styles.formContent}>
                        {/* Client Summary */}
                        <div style={{ marginBottom: '1rem' }}>
                            <h4 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--dash-text)' }}>{accountData.client.name}</h4>
                            <div style={{ color: 'var(--dash-nav-text)', fontSize: '0.875rem' }}>{accountData.client.businessName}</div>
                        </div>

                        {/* Balance Card */}
                        <div className={styles.balanceCard}>
                            <div className={styles.balanceInfo}>
                                <span className={styles.balanceLabel}>Saldo Actual</span>
                                <span className={`${styles.balanceValue} ${accountData.balance > 0 ? styles.negative : (accountData.balance < 0 ? styles.positive : styles.neutral)}`}>
                                    ${Math.abs(accountData.balance).toLocaleString()}
                                    <span style={{ fontSize: '0.875rem', fontWeight: 500, marginLeft: '0.5rem', color: 'var(--dash-nav-text)' }}>
                                        {accountData.balance > 0 ? '(Debe)' : (accountData.balance < 0 ? '(A Favor)' : '')}
                                    </span>
                                </span>
                            </div>
                        </div>

                        {/* Transactions */}
                        <div className={styles.transactionList}>
                            {accountData.transactions.map(tx => (
                                <div key={tx.id} className={styles.transactionItem} onClick={() => setExpandedTxId(expandedTxId === tx.id ? null : tx.id)}>
                                    <div className={styles.transactionHeader}>
                                        <div className={styles.tType}>
                                            {tx.type === 'invoice' ? <FileText size={16} color="#3b82f6" /> : <CheckCircle size={16} color="#10b981" />}
                                            {tx.type === 'invoice' ? 'Factura' : 'Pago'}
                                        </div>
                                        <div className={`${styles.tAmount} ${tx.type === 'invoice' ? styles.negative : styles.positive}`}>
                                            {tx.type === 'invoice' ? '+' : '-'}${tx.amount.toLocaleString()}
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
                                        <div className={styles.tDate}>{tx.date} - {tx.description}</div>
                                        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--dash-nav-text)' }}>Bal: ${tx.balanceSnapshot.toLocaleString()}</div>
                                    </div>

                                    {/* Expansion */}
                                    {expandedTxId === tx.id && (
                                        <div className={styles.transactionDetails} onClick={(e) => e.stopPropagation()}>
                                            {tx.type === 'invoice' ? (
                                                <>
                                                    <div className={styles.detailTitle}>Detalle de Items</div>
                                                    {tx.items.map((item, idx) => (
                                                        <div key={idx} className={styles.detailRow}>
                                                            <span>{item.qty}x {item.desc}</span>
                                                            <span>${item.price.toLocaleString()}</span>
                                                        </div>
                                                    ))}
                                                </>
                                            ) : (
                                                <>
                                                    <div className={styles.detailTitle}>Detalle de Pago</div>
                                                    <div className={styles.detailRow}>
                                                        <span>Método de Pago</span>
                                                        <span>{tx.method}</span>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardClients;
