import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code2, Sun, Moon } from 'lucide-react';
import clsx from 'clsx';
import { useTheme } from '../../context/ThemeContext';
import styles from './Header.module.css';

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => setIsOpen(false);

    const navItems = [
        { label: 'Inicio', path: '/' },
        { label: 'Proyectos', path: '/projects' },
        { label: 'Sobre mí', path: '/about' },
        { label: 'Contacto', path: '/contact' },
    ];

    return (
        <header className={styles.header}>
            <div className={clsx('container', styles.navContainer)}>
                <Link to="/" className={styles.logo} onClick={closeMenu}>
                    <Code2 size={28} />
                    <span>DevPortfolio</span>
                </Link>

                {/* Desktop Nav */}
                <nav>
                    <ul className={styles.navList}>
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={clsx(styles.navLink, location.pathname === item.path && styles.activeNavLink)}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className={styles.actions}>
                    <button
                        className={styles.themeToggle}
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    {/* Mobile Toggle */}
                    <button className={styles.mobileToggle} onClick={toggleMenu} aria-label="Toggle menu">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>


                {/* Mobile Menu */}
                <div className={clsx(styles.mobileMenu, isOpen && styles.mobileMenuOpen)}>
                    <ul className={styles.mobileList}>
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={clsx(styles.navLink, location.pathname === item.path && styles.activeNavLink)}
                                    onClick={closeMenu}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </header>
    );
};

export default Header;
