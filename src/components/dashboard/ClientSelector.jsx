import React, { useState, useEffect, useRef } from 'react';
import { Search, X, User } from 'lucide-react';
import styles from './ClientSelector.module.css';

const ClientSelector = ({
    clients = [],
    value = null,
    onChange = () => { },
    placeholder = "Buscar cliente (nombre o DNI)..."
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    // Filter logic
    const filteredClients = clients.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSelect = (client) => {
        onChange(client);
        setSearchTerm('');
        setIsOpen(false);
    };

    const handleClear = () => {
        onChange(null);
        setSearchTerm('');
    };

    return (
        <div className={styles.wrapper} ref={wrapperRef}>
            {!value ? (
                <div className={styles.searchContainer}>
                    <Search size={18} className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder={placeholder}
                        value={searchTerm}
                        onChange={(e) => {
                            setSearchTerm(e.target.value);
                            setIsOpen(true);
                        }}
                        onFocus={() => setIsOpen(true)}
                        className={styles.input}
                    />
                    {searchTerm && (
                        <button className={styles.clearSearchBtn} onClick={() => setSearchTerm('')}>
                            <X size={16} />
                        </button>
                    )}

                    {isOpen && (searchTerm || !value) && (
                        <div className={styles.dropdown}>
                            {filteredClients.slice(0, 10).map(client => (
                                <div
                                    key={client.id}
                                    className={styles.option}
                                    onClick={() => handleSelect(client)}
                                >
                                    <div className={styles.avatar}>
                                        {client.name.charAt(0)}
                                    </div>
                                    <span>{client.name}</span>
                                </div>
                            ))}
                            {filteredClients.length === 0 && (
                                <div className={styles.empty}>No se encontraron clientes</div>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <div className={styles.selectedCard}>
                    <div className={styles.cardInfo}>
                        <div className={styles.cardAvatar}>
                            {value.name.charAt(0)}
                        </div>
                        <div>
                            <span className={styles.cardLabel}>Cliente seleccionado</span>
                            <div className={styles.cardName}>{value.name}</div>
                        </div>
                    </div>
                    <button className={styles.removeBtn} onClick={handleClear} title="Quitar cliente">
                        <X size={16} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default ClientSelector;
