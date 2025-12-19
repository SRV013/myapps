import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, Users, ArrowRight } from 'lucide-react';

const DashboardPayments = () => {
    const navigate = useNavigate();

    const sections = [
        {
            title: "Pagos a Proveedores",
            description: "Gestionar cuentas por pagar, registrar pagos a proveedores y ver historial.",
            icon: Truck,
            path: "proveedores",
            color: "#f59e0b",
            bgColor: "#fffbeb"
        },
        {
            title: "Cobros a Clientes",
            description: "Gestionar cobranzas, registrar abonos de clientes y ver saldo pendiente.",
            icon: Users,
            path: "clientes",
            color: "#10b981",
            bgColor: "#ecfdf5"
        }
    ];

    return (
        <div style={{ paddingBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--dash-text)', marginBottom: '1.5rem' }}>
                Gestión de Pagos y Cobranzas
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {sections.map(section => (
                    <div
                        key={section.path}
                        onClick={() => navigate(section.path)}
                        style={{
                            background: 'var(--dash-card-bg)',
                            border: '1px solid var(--dash-table-border)',
                            borderRadius: '1rem',
                            padding: '2rem',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '1rem',
                            boxShadow: 'var(--dash-card-shadow)'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-4px)';
                            e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.1)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'var(--dash-card-shadow)';
                        }}
                    >
                        <div style={{
                            width: '48px', height: '48px',
                            borderRadius: '12px',
                            background: section.bgColor,
                            color: section.color,
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                            <section.icon size={24} />
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--dash-text)', marginBottom: '0.5rem' }}>{section.title}</h3>
                            <p style={{ color: 'var(--dash-nav-text)', fontSize: '0.925rem', lineHeight: '1.5' }}>{section.description}</p>
                        </div>

                        <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '0.5rem', color: section.color, fontWeight: 500 }}>
                            Ingresar <ArrowRight size={16} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DashboardPayments;
