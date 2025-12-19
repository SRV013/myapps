import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { projects } from '../data/projects';
import styles from './ProjectDetail.module.css';

const ProjectDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const project = projects.find(p => p.id === parseInt(id));

    if (!project) {
        return (
            <div className="container" style={{ padding: '4rem', textAlign: 'center' }}>
                <h2>Proyecto no encontrado</h2>
                <Button onClick={() => navigate('/projects')} style={{ marginTop: '1rem' }}>
                    Volver a Proyectos
                </Button>
            </div>
        );
    }

    return (
        <motion.div
            className="container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className={styles.header}>
                <Button variant="secondary" onClick={() => navigate(-1)} className={styles.backBtn}>
                    <ArrowLeft size={16} /> Volver
                </Button>
            </div>

            <div className={styles.contentWrapper}>
                <div className={styles.imageSection}>
                    <img src={project.image} alt={project.title} className={styles.mainImage} />
                </div>

                <div className={styles.infoSection}>
                    <span className={styles.category}>{project.category}</span>
                    <h1 className={styles.title}>{project.title}</h1>

                    <div className={styles.tags}>
                        {project.tags.map(tag => (
                            <span key={tag} className={styles.tag}>
                                <Tag size={12} /> {tag}
                            </span>
                        ))}
                    </div>

                    <p className={styles.description}>
                        {project.description}
                        <br /><br />
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>

                    <div className={styles.actions}>
                        <Button size="large" onClick={() => {
                            if (project.link === '#') return;
                            if (project.link.startsWith('/')) {
                                navigate(project.link);
                            } else {
                                window.open(project.link, '_blank', 'noopener,noreferrer');
                            }
                        }}>
                            Ver Sitio <ExternalLink size={18} />
                        </Button>
                        <Button variant="outline" size="large">
                            Código Fuente <Github size={18} />
                        </Button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectDetail;
