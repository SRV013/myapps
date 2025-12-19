import React, { useState } from 'react';
import { Settings, DollarSign, Users, Moon, Sun, Lock } from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';
import styles from './DashboardSettings.module.css';

const DashboardSettings = () => {
    const { theme, toggleTheme } = useTheme();
    const [dolarOficial, setDolarOficial] = useState(850.50);
    const [allowNegativeStock, setAllowNegativeStock] = useState(false);

    // Dummy Users
    const [users] = useState([
        { id: 1, name: "Admin User", email: "admin@empresa.com", role: "admin" },
        { id: 2, name: "Juan Pérez", email: "ventas@empresa.com", role: "user" },
        { id: 3, name: "Maria Garcia", email: "contaduria@empresa.com", role: "user" },
    ]);

    return (
        <div className={styles.settingsContainer}>

            {/* General Settings */}
            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <Settings size={20} className="text-blue-600" />
                    <h3 className={styles.sectionTitle}>General</h3>
                </div>
                <div className={styles.sectionContent}>
                    <div className={styles.settingRow}>
                        <div className={styles.settingInfo}>
                            <div className={styles.settingLabel} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                                Tema del Sistema
                            </div>
                            <div className={styles.settingDesc}>
                                Cambiar entre modo claro y oscuro.
                            </div>
                        </div>
                        <label className={styles.switch}>
                            <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Financial Settings */}
            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <DollarSign size={20} color="#10b981" />
                    <h3 className={styles.sectionTitle}>Finanzas y Precios</h3>
                </div>
                <div className={styles.sectionContent}>
                    <div className={styles.settingRow}>
                        <div className={styles.settingInfo}>
                            <div className={styles.settingLabel}>Valor Dólar Oficial</div>
                            <div className={styles.settingDesc}>Utilizado para costos de importación.</div>
                        </div>
                        <div className={styles.inputGroup}>
                            <span>$</span>
                            <input
                                type="number"
                                className={styles.numberInput}
                                value={dolarOficial}
                                onChange={(e) => setDolarOficial(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className={styles.settingRow}>
                        <div className={styles.settingInfo}>
                            <div className={styles.settingLabel}>Permitir Stock Negativo</div>
                            <div className={styles.settingDesc}>Permitir ventas de productos sin stock.</div>
                        </div>
                        <label className={styles.switch}>
                            <input
                                type="checkbox"
                                checked={allowNegativeStock}
                                onChange={(e) => setAllowNegativeStock(e.target.checked)}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>
            </div>

            {/* Users & Permissions */}
            <div className={styles.section}>
                <div className={styles.sectionHeader}>
                    <Users size={20} color="#6366f1" />
                    <h3 className={styles.sectionTitle}>Usuarios y Permisos</h3>
                </div>
                <div className={styles.sectionContent} style={{ padding: 0 }}>
                    <table className={styles.userTable}>
                        <thead>
                            <tr>
                                <th>Usuario</th>
                                <th>Email</th>
                                <th>Rol</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td style={{ fontWeight: 500 }}>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`${styles.roleBadge} ${user.role === 'admin' ? styles.roleAdmin : styles.roleUser}`}>
                                            {user.role === 'admin' ? 'Administrador' : 'Vendedor'}
                                        </span>
                                    </td>
                                    <td>
                                        <button style={{ background: 'none', border: 'none', color: '#64748b', cursor: 'pointer' }}>
                                            <Settings size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div style={{ padding: '1rem', borderTop: '1px solid var(--dash-table-border)', textAlign: 'center' }}>
                        <button style={{ color: '#2563eb', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer' }}>
                            + Agregar Nuevo Usuario
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default DashboardSettings;
