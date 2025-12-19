import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    TrendingUp,
    Users,
    Settings,
    LogOut,
    Bell,
    Search,
    Moon,
    Sun,
    Menu,
    X,
    ShoppingBag,
    Truck,
    ClipboardList,
    FileText,
    Wallet,
    Banknote
} from 'lucide-react';
import { useTheme } from '../../../context/ThemeContext';
import styles from './Dashboard.module.css';
import NotificationsPopover from '../../../components/dashboard/NotificationsPopover';

const DashboardLayout = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Notifications State
    const [showNotifications, setShowNotifications] = useState(false);
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'order', message: 'Nueva orden de compra #1024 pendiente de revisión', time: 'Hace 5 min', read: false },
        { id: 2, type: 'stock', message: 'Stock bajo en: Auriculares Wireless Premium', time: 'Hace 30 min', read: false },
        { id: 3, type: 'success', message: 'Pago recibido de Cliente Mostrador', time: 'Hace 2 horas', read: true },
        { id: 4, type: 'info', message: 'Actualización del sistema programada para mañana', time: 'Hace 5 horas', read: true },
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleMarkAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const handleLogout = () => {
        // In a real app this would handle auth logout
        navigate('/projects/4'); // Go back to project detail
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const getPageTitle = () => {
        if (location.pathname.includes('/historial/ventas')) return 'Historial de Ventas';
        if (location.pathname.includes('/historial/compras')) return 'Historial de Compras';
        if (location.pathname.includes('/historial')) return 'Historial';
        if (location.pathname.includes('/ventas')) return 'Ventas';
        if (location.pathname.includes('/presupuestos')) return 'Presupuestos';
        if (location.pathname.includes('/compras')) return 'Nueva Compra';
        if (location.pathname.includes('/clientes')) return 'Gestión de Clientes';
        if (location.pathname.includes('/proveedores')) return 'Gestión de Proveedores';
        if (location.pathname.includes('/estadisticas')) return 'Reportes y Estadísticas';
        if (location.pathname.includes('/ajustes')) return 'Ajustes del Sistema';
        if (location.pathname.includes('/ajustes')) return 'Ajustes del Sistema';
        if (location.pathname.includes('/perfil')) return 'Mi Perfil';
        if (location.pathname.includes('/caja')) return 'Caja y Saldos';
        return 'Control de Stock';
    };

    return (
        <div className={styles.dashboardContainer}>
            {/* Mobile Overlay */}
            {isMobileMenuOpen && (
                <div className={styles.overlay} onClick={() => setIsMobileMenuOpen(false)} />
            )}

            {/* Sidebar */}
            <div className={`${styles.sidebar} ${isMobileMenuOpen ? styles.mobileOpen : ''}`}>
                <div className={styles.logoContainer}>
                    <div style={{ padding: '0.25rem', background: '#2563eb', borderRadius: '0.25rem' }}>
                        <LayoutDashboard color="white" size={20} />
                    </div>
                    <span className={styles.logoText}>DashCom</span>

                    {/* Close button for mobile */}
                    <button
                        className={styles.closeMenuBtn}
                        onClick={() => setIsMobileMenuOpen(false)}
                    >
                        <ShoppingBag size={20} />
                    </button>
                </div>

                <nav className={styles.nav}>
                    <div className={styles.navGroup}>
                        <div className={styles.navHeader}>Principal</div>
                        <div
                            className={`${styles.navItem} ${location.pathname.endsWith('/ventas') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/ventas');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <ShoppingCart size={20} />
                            <span>Ventas</span>
                        </div>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/compras') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/compras');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <ShoppingBag size={20} />
                            <span>Compras</span>
                        </div>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/presupuestos') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/presupuestos');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <FileText size={20} />
                            <span>Presupuestos</span>
                        </div>

                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/pagos') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/pagos');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <Banknote size={20} />
                            <span>Pagos</span>
                        </div>

                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/caja') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/caja');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <Wallet size={20} />
                            <span>Caja y Saldos</span>
                        </div>
                    </div>

                    <div className={styles.navGroup}>
                        <div className={styles.navHeader}>Administración</div>

                        <div
                            className={`${styles.navItem} ${location.pathname.endsWith('/dashboard-ecommerce') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <Package size={20} />
                            <span>Stock</span>
                        </div>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/clientes') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/clientes');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <Users size={20} />
                            <span>Clientes</span>
                        </div>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/proveedores') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/proveedores');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <Truck size={20} />
                            <span>Proveedores</span>
                        </div>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/historial') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/historial');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <ClipboardList size={20} />
                            <span>Historial</span>
                        </div>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/estadisticas') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/estadisticas');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <TrendingUp size={20} />
                            <span>Estadísticas</span>
                        </div>
                    </div>

                    <div style={{ marginTop: 'auto' }}>
                        <div
                            className={`${styles.navItem} ${location.pathname.includes('/ajustes') ? styles.active : ''}`}
                            onClick={() => {
                                navigate('/demos/dashboard-ecommerce/ajustes');
                                setIsMobileMenuOpen(false);
                            }}
                        >
                            <Settings size={20} />
                            <span>Ajustes</span>
                        </div>
                        <div className={styles.navItem} onClick={handleLogout} style={{ color: '#ef4444' }}>
                            <LogOut size={20} />
                            <span>Cerrar sesión</span>
                        </div>
                    </div>
                </nav>
            </div>

            {/* Main Content Area */}
            <div className={styles.mainContent}>
                {/* Top Header */}
                <header className={styles.header}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button className={styles.menuBtn} onClick={toggleMobileMenu}>
                            <Menu size={24} color={theme === 'dark' ? '#f3f4f6' : '#1f2937'} />
                        </button>
                        <h2 className={styles.headerTitle}>{getPageTitle()}</h2>
                    </div>

                    <div className={styles.userProfile}>
                        <button
                            onClick={toggleTheme}
                            className={styles.themeToggle}
                            aria-label="Toggle theme"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <div style={{ position: 'relative', marginRight: '0.5rem' }}>
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}
                            >
                                <Bell size={20} color={theme === 'dark' ? '#94a3b8' : '#6b7280'} />
                                {unreadCount > 0 && (
                                    <span style={{
                                        position: 'absolute',
                                        top: -2,
                                        right: -2,
                                        width: 16,
                                        height: 16,
                                        borderRadius: '50%',
                                        background: '#ef4444',
                                        color: 'white',
                                        fontSize: '0.65rem',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        fontWeight: 700
                                    }}>
                                        {unreadCount}
                                    </span>
                                )}
                            </button>
                            {showNotifications && (
                                <NotificationsPopover
                                    notifications={notifications}
                                    onMarkAllRead={handleMarkAllRead}
                                    onClose={() => setShowNotifications(false)}
                                />
                            )}
                        </div>
                        <div className={styles.userInfo} onClick={() => navigate('/demos/dashboard-ecommerce/perfil')} style={{ cursor: 'pointer' }}>
                            <div className={styles.avatar}>A</div>
                            <span className={styles.userName}>Admin User</span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className={styles.contentScroll}>
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

// Icon helper since 'ShoppingBag' wasn't imported initially and I used 'ShoppingBagIcon' in render


export default DashboardLayout;
