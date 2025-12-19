import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Truck } from 'lucide-react';
import styles from './ClientSelector.module.css';

const SupplierSelector = ({
    suppliers = [],
    value = null,
    onChange = () => { },
    placeholder = "Buscar proveedor (nombre, razón social)..."
}) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    // Filter logic
    const filteredSuppliers = suppliers.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (s.businessName && s.businessName.toLowerCase().includes(searchTerm.toLowerCase()))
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

    const handleSelect = (supplier) => {
        onChange(supplier);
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
                            {filteredSuppliers.slice(0, 10).map(supplier => (
                                <div
                                    key={supplier.id}
                                    className={styles.option}
                                    onClick={() => handleSelect(supplier)}
                                >
                                    <div className={styles.supplierAvatar}>
                                        {supplier.name.charAt(0)}
                                    </div>
                                    <span>{supplier.name}</span>
                                </div>
                            ))}
                            {filteredSuppliers.length === 0 && (
                                <div className={styles.empty}>No se encontraron proveedores</div>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <div className={styles.supplierSelectedCard}>
                    <div className={styles.cardInfo}>
                        <div className={styles.supplierAvatar}>
                            {value.name.charAt(0)}
                        </div>
                        <div>
                            <span className={styles.cardLabel}>Proveedor seleccionado</span>
                            <div className={styles.cardName}>{value.name}</div>
                        </div>
                    </div>
                    <button className={styles.removeBtn} onClick={handleClear} title="Quitar proveedor">
                        <X size={16} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default SupplierSelector;
