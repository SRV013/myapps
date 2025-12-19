import React from 'react';
import { Bell, Package, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import styles from './NotificationsPopover.module.css';

const NotificationsPopover = ({ notifications, onMarkAllRead, onClose }) => {
    const getIcon = (type) => {
        switch (type) {
            case 'order': return <Package size={18} />;
            case 'stock': return <AlertTriangle size={18} />;
            case 'success': return <CheckCircle size={18} />;
            default: return <Info size={18} />;
        }
    };

    const getTypeClass = (type) => {
        switch (type) {
            case 'order': return styles.info;
            case 'stock': return styles.warning;
            case 'success': return styles.success;
            default: return styles.info;
        }
    };

    return (
        <div className={styles.popover}>
            <div className={styles.header}>
                <div className={styles.title}>Notificaciones</div>
                <button className={styles.markAllBtn} onClick={onMarkAllRead}>
                    Marcar todo leído
                </button>
            </div>
            <div className={styles.list}>
                {notifications.length === 0 ? (
                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--dash-nav-text)', fontSize: '0.875rem' }}>
                        No tienes notificaciones
                    </div>
                ) : (
                    notifications.map(notif => (
                        <div key={notif.id} className={`${styles.item} ${!notif.read ? styles.unread : ''}`}>
                            <div className={`${styles.iconContainer} ${getTypeClass(notif.type)}`}>
                                {getIcon(notif.type)}
                            </div>
                            <div className={styles.content}>
                                <div className={styles.message}>{notif.message}</div>
                                <div className={styles.time}>{notif.time}</div>
                            </div>
                            {!notif.read && (
                                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#2563eb', marginTop: 6 }}></div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default NotificationsPopover;
