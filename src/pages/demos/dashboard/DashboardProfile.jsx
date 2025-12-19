import React, { useState } from 'react';
import { Camera, Mail, User, Lock, Save } from 'lucide-react';
import styles from './DashboardProfile.module.css';
import Button from '../../../components/ui/Button';

const DashboardProfile = () => {
    const [formData, setFormData] = useState({
        name: "Admin User",
        email: "admin@empresa.com",
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        alert("Perfil actualizado correctamente");
    };

    return (
        <div className={styles.profileContainer}>


            <div className={styles.header}>
                <div className={styles.avatarContainer}>
                    <div className={styles.avatar}>A</div>
                    <button className={styles.uploadBtn}>
                        <Camera size={16} />
                    </button>
                </div>
                <h2 className={styles.name}>{formData.name}</h2>
                <div className={styles.role}>Administrador del Sistema</div>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Nombre Completo</label>
                    <div style={{ position: 'relative' }}>
                        <User size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                        <input
                            type="text"
                            name="name"
                            className={styles.input}
                            value={formData.name}
                            onChange={handleChange}
                            style={{ paddingLeft: '2.5rem' }}
                        />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Correo Electrónico</label>
                    <div style={{ position: 'relative' }}>
                        <Mail size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                        <input
                            type="email"
                            name="email"
                            className={styles.input}
                            value={formData.email}
                            onChange={handleChange}
                            style={{ paddingLeft: '2.5rem' }}
                        />
                    </div>
                </div>

                <div style={{ margin: '2rem 0 1.5rem', borderTop: '1px solid var(--dash-table-border)' }}></div>
                <h3 className={styles.label} style={{ fontSize: '1rem', marginBottom: '1rem' }}>Cambiar Contraseña</h3>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Contraseña Actual</label>
                    <div style={{ position: 'relative' }}>
                        <Lock size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                        <input
                            type="password"
                            name="currentPassword"
                            className={styles.input}
                            value={formData.currentPassword}
                            onChange={handleChange}
                            placeholder="••••••••"
                            style={{ paddingLeft: '2.5rem' }}
                        />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Nueva Contraseña</label>
                    <div style={{ position: 'relative' }}>
                        <Lock size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                        <input
                            type="password"
                            name="newPassword"
                            className={styles.input}
                            value={formData.newPassword}
                            onChange={handleChange}
                            placeholder="••••••••"
                            style={{ paddingLeft: '2.5rem' }}
                        />
                    </div>
                </div>

                <div className={styles.actions}>
                    <button type="button" className={styles.cancelBtn}>Cancelar</button>
                    <button type="submit" className={styles.saveBtn}>Guardar Cambios</button>
                </div>
            </form>
        </div>
    );
};

export default DashboardProfile;
