import { Github, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.content}`}>
                <div className={styles.copy}>
                    &copy; {new Date().getFullYear()} DevPortfolio. Desarrollado con React y Vite.
                </div>
                <div className={styles.socials}>
                    <a href="https://github.com/SRV013" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="Github"><Github size={20} /></a>
                    <a href="https://www.linkedin.com/in/andres-markovic-162395289/" target="_blank" rel="noopener noreferrer" className={styles.socialLink} aria-label="LinkedIn"><Linkedin size={20} /></a>
                    <a href="mailto:srv013@gmail.com" className={styles.socialLink} aria-label="Email"><Mail size={20} /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
