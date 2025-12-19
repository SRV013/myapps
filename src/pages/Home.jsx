import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Database, Layout } from 'lucide-react';
import Button from '../components/ui/Button';
import ProjectCard from '../components/projects/ProjectCard'; // Re-use
import SEO from '../components/common/SEO';
import { projects } from '../data/projects';
import styles from './Home.module.css';

const Home = () => {
    const featuredProjects = projects.slice(0, 3); // Show top 3

    return (
        <>
            <SEO
                title="Desarrollador Full Stack"
                description="Portafolio de un Desarrollador Full Stack especializado en React, Node.js y aplicaciones web modernas."
            />
            {/* Hero Section */}
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.heroContent}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <h1 className={styles.title}>
                                Creando Experiencias <span className={styles.gradient}>Digitales</span> No Solo Sitios Web.
                            </h1>
                            <p className={styles.subtitle}>
                                Soy un desarrollador full-stack especializado en construir experiencias digitales excepcionales.
                                Con mas de 20 proyectos exitosos, doy vida a las ideas con tecnologías modernas.
                            </p>
                            <div className={styles.heroActions}>
                                <Link to="/projects">
                                    <Button size="large">
                                        Ver Mis Trabajos <ArrowRight size={20} />
                                    </Button>
                                </Link>
                                <Link to="/contact">
                                    <Button variant="secondary" size="large">
                                        Contactame
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Services/Skills Section */}
            <section className={styles.services}>
                <div className="container">
                    <div className={styles.servicesGrid}>
                        <div className={styles.serviceCard}>
                            <Layout className={styles.serviceIcon} size={40} />
                            <h3>Desarrollo Frontend</h3>
                            <p>Creación de interfaces de usuario responsivas, interactivas y de alto rendimiento usando React y CSS moderno.</p>
                        </div>
                        <div className={styles.serviceCard}>
                            <Database className={styles.serviceIcon} size={40} />
                            <h3>Arquitectura Backend</h3>
                            <p>Construcción de APIs robustas y esquemas de base de datos escalables para potenciar aplicaciones complejas.</p>
                        </div>
                        <div className={styles.serviceCard}>
                            <Code2 className={styles.serviceIcon} size={40} />
                            <h3>Soluciones Full Stack</h3>
                            <p>Desarrollo integral desde el concepto hasta el despliegue, asegurando una integración perfecta.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className={styles.featured}>
                <div className="container">
                    <div className={styles.sectionHeader}>
                        <h2>Proyectos Destacados</h2>
                        <Link to="/projects" className={styles.link}>
                            Ver Todos <ArrowRight size={16} />
                        </Link>
                    </div>
                    <div className={styles.projectGrid}>
                        {featuredProjects.map(project => (
                            <ProjectCard key={project.id} project={project} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Home;
