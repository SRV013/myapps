import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, X, User, MapPin, FileText, Phone, Mail, Truck } from 'lucide-react';
import Button from '../../../components/ui/Button';
import styles from './DashboardSuppliers.module.css';

const DashboardSuppliers = () => {
    // Dummy Data for Suppliers
    const [suppliers, setSuppliers] = useState([
        {
            id: 1,
            name: "Distribuidora Tech S.A.",
            businessName: "Distribuidora Tech S.A.",
            email: "ventas@distributech.com",
            phone: "+54 9 11 4444-5555",
            address: "Parque Industrial Oeste",
            city: "Moreno",
            province: "Buenos Aires",
            zip: "1744",
            cuit: "30-11223344-5",
            taxCondition: "Responsable Inscripto",
            status: "active"
        },
        {
            id: 2,
            name: "Importadora Global",
            businessName: "Importadora Global S.R.L.",
            email: "contacto@globalimport.com",
            phone: "+54 9 341 222-3333",
            address: "Av. Puerto 500",
            city: "Rosario",
            province: "Santa Fe",
            zip: "2000",
            cuit: "30-55667788-9",
            taxCondition: "Responsable Inscripto",
            status: "active"
        },
        {
            id: 3,
            name: "Electro Partes",
            businessName: "Electro Partes Arg",
            email: "pedidos@electropartes.com.ar",
            phone: "+54 9 351 444-8888",
            address: "Ruta 9 Km 50",
            city: "Córdoba",
            province: "Córdoba",
            zip: "5000",
            cuit: "30-99887766-5",
            taxCondition: "Responsable Inscripto",
            status: "inactive"
        }
    ]);

    const [searchQuery, setSearchQuery] = useState('');
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState(null);

    // Form State
    const initialForm = {
        name: '', businessName: '', email: '', phone: '',
        address: '', city: '', province: '', zip: '',
        cuit: '', taxCondition: 'Responsable Inscripto'
    };
    const [formData, setFormData] = useState(initialForm);

    // Derived State
    const filteredSuppliers = useMemo(() => {
        return suppliers.filter(s =>
            s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            s.email.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [suppliers, searchQuery]);

    const stats = useMemo(() => {
        return {
            total: suppliers.length,
            active: suppliers.filter(s => s.status === 'active').length,
            inactive: suppliers.filter(s => s.status === 'inactive').length
        };
    }, [suppliers]);

    // Handlers
    const handleOpenPanel = (supplier = null) => {
        if (supplier) {
            setEditingSupplier(supplier);
            setFormData(supplier);
        } else {
            setEditingSupplier(null);
            setFormData(initialForm);
        }
        setIsPanelOpen(true);
    };

    const handleClosePanel = () => {
        setIsPanelOpen(false);
        setEditingSupplier(null);
        setFormData(initialForm);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingSupplier) {
            // Update
            setSuppliers(prev => prev.map(s => s.id === editingSupplier.id ? { ...formData, id: s.id } : s));
        } else {
            // Create
            const newSupplier = {
                ...formData,
                id: Math.max(...suppliers.map(s => s.id), 0) + 1,
                status: 'active'
            };
            setSuppliers(prev => [...prev, newSupplier]);
        }
        handleClosePanel();
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Está seguro de eliminar este proveedor?')) {
            setSuppliers(prev => prev.filter(s => s.id !== id));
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
                    <h3 className={styles.statTitle}>Total Proveedores</h3>
                    <div className={styles.statValue}>{stats.total}</div>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Activos</h3>
                    <div className={styles.statValue} style={{ color: '#10b981' }}>{stats.active}</div>
                </div>
                <div className={styles.statCard}>
                    <h3 className={styles.statTitle}>Inactivos</h3>
                    <div className={styles.statValue} style={{ color: '#ef4444' }}>{stats.inactive}</div>
                </div>
            </div>

            <div className={styles.listSection}>
                <div className={styles.controls}>
                    <div className={styles.searchWrapper}>
                        <Search color="#9ca3af" size={20} />
                        <input
                            type="text"
                            placeholder="Buscar proveedor..."
                            className={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button onClick={() => handleOpenPanel()}>
                        <Plus size={20} style={{ marginRight: '0.5rem' }} /> Nuevo Proveedor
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
                                {filteredSuppliers.map(supplier => (
                                    <tr key={supplier.id}>
                                        <td>
                                            <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                <Truck size={16} color="#6b7280" />
                                                {supplier.name}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--dash-nav-text)', marginLeft: '1.5rem' }}>{supplier.businessName}</div>
                                        </td>
                                        <td>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                                <Mail size={12} /> {supplier.email}
                                            </div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>
                                                <Phone size={12} /> {supplier.phone}
                                            </div>
                                        </td>
                                        <td>
                                            <div>{supplier.city}, {supplier.province}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>{supplier.address}</div>
                                        </td>
                                        <td>
                                            <div style={{ fontWeight: 500 }}>{supplier.taxCondition}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--dash-nav-text)' }}>{supplier.cuit}</div>
                                        </td>
                                        <td style={{ textAlign: 'right' }}>
                                            <button className={styles.actionBtn} onClick={() => handleOpenPanel(supplier)}>
                                                <Edit2 size={16} />
                                            </button>
                                            <button className={`${styles.actionBtn} ${styles.delete}`} onClick={() => handleDelete(supplier.id)}>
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
                        {editingSupplier ? 'Editar Proveedor' : 'Nuevo Proveedor'}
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
                                <label className={styles.label}>Nombre / Fantasía *</label>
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
                                    <option value="Responsable Inscripto">Responsable Inscripto</option>
                                    <option value="Monotributista">Monotributista</option>
                                    <option value="Exento">Exento</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <button type="submit" style={{ display: 'none' }}></button>
                </form>

                <div className={styles.panelFooter}>
                    <button type="button" className={styles.cancelBtn} onClick={handleClosePanel}>Cancelar</button>
                    <Button onClick={handleSubmit}>
                        {editingSupplier ? 'Guardar Cambios' : 'Crear Proveedor'}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default DashboardSuppliers;
