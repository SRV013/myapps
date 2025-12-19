import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, Award } from 'lucide-react';
import SEO from '../components/common/SEO';
import styles from './About.module.css';

const About = () => {
    return (
        <div className="container">
            <SEO
                title="Sobre Mí"
                description="Conoce más sobre mi experiencia, habilidades y trayectoria como desarrollador."
            />
            <div className={styles.aboutWrapper}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className={styles.bio}
                >
                    <h1 className={styles.title}>Sobre Mí</h1>
                    <p className={styles.lead}>
                        Soy Analista de Sistemas con una sólida trayectoria en el desarrollo de software.
                    </p>
                    <p className={styles.text}>
                        Mi carrera comenzó con la programación en lenguajes como Visual Basic, Pascal, C++ y Delphi.
                        En 2005, expandí mi conocimiento al mundo del desarrollo web mediante cursos certificados de PHP, HTML, JS y MySQL.
                    </p>
                    <p className={styles.text}>
                        En 2020, realicé cursos intensivos en academias como Udemy, adquiriendo conocimientos en React, Node.js y JavaScript.
                        Actualmente, estoy liderando la modernización de proyectos que cuentan con más de 50 tablas, usando el ecosistema de AWS.
                    </p>
                    <p className={styles.text}>
                        Mi experiencia combina un profundo conocimiento de las tecnologías tradicionales y modernas, lo que me permite abordar proyectos desde una perspectiva integral y orientada a la solución de problemas.
                    </p>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>+20</span>
                            <span className={styles.statLabel}>Años de Experiencia</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>+50</span>
                            <span className={styles.statLabel}>Proyectos Completados</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>100%</span>
                            <span className={styles.statLabel}>Satisfacción</span>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={styles.details}
                >
                    <div className={styles.card}>
                        <h3><Briefcase size={20} className={styles.icon} /> Experiencia</h3>
                        <ul className={styles.list}>
                            <li>
                                <strong>Senior Frontend Dev</strong> - (2019 - Presente)
                            </li>
                            <li>
                                <strong>Full Stack Developer</strong> - (2019 - 2022)
                            </li>
                            <li>
                                <strong>Freelance Developer</strong> - (2019 - 2020)
                            </li>
                        </ul>
                    </div>

                    <div className={styles.card}>
                        <h3><Award size={20} className={styles.icon} /> Habilidades</h3>
                        <div className={styles.skills}>
                            <span>React</span>
                            <span>Next.js</span>
                            <span>Node.js</span>
                            <span>TypeScript</span>
                            <span>PostgreSQL</span>
                            <span>AWS</span>
                            <span>Docker</span>
                            <span>PHP</span>
                            <span>MySQL</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
