import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Button from '../components/ui/Button';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <div className="container">
            <div className={styles.contactWrapper}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className={styles.info}
                >
                    <h1 className={styles.title}>Trabajemos Juntos</h1>
                    <p className={styles.subtitle}>
                        ¿Tienes un proyecto en mente? Me encantaría escuchar sobre él. Envíame un mensaje y te responderé lo antes posible.
                    </p>

                    <div className={styles.contactDetails}>
                        <div className={styles.detailItem}>
                            <Mail className={styles.icon} size={24} />
                            <div>
                                <h3>Email</h3>
                                <p>srv013@gmail.com</p>
                            </div>
                        </div>
                        <div className={styles.detailItem}>
                            <Phone className={styles.icon} size={24} />
                            <div>
                                <h3>Teléfono</h3>
                                <p>2235910296</p>
                            </div>
                        </div>
                        <div className={styles.detailItem}>
                            <MapPin className={styles.icon} size={24} />
                            <div>
                                <h3>Ubicación</h3>
                                <p>Mar del Plata, Argentina</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name">Nombre</label>
                            <input type="text" id="name" placeholder="Tu Nombre" />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="tu@email.com" />
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="message">Mensaje</label>
                            <textarea id="message" rows="5" placeholder="Cuéntame sobre tu proyecto..."></textarea>
                        </div>
                        <Button type="submit" size="large" style={{ width: '100%' }}>
                            Enviar Mensaje <Send size={18} />
                        </Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
