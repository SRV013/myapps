import { Link } from 'react-router-dom';
import { ExternalLink, Github } from 'lucide-react';
import Button from '../ui/Button';
import styles from './ProjectCard.module.css';

const ProjectCard = ({ project }) => {
    return (
        <article className={styles.card}>
            <div className={styles.imageContainer}>
                <img src={project.image} alt={project.title} className={styles.image} loading="lazy" />
            </div>
            <div className={styles.content}>
                <span className={styles.category}>{project.category}</span>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.tags}>
                    {project.tags.slice(0, 3).map(tag => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                    {project.tags.length > 3 && (
                        <span className={styles.tag}>+{project.tags.length - 3}</span>
                    )}
                </div>

                <div className={styles.actions}>
                    <Link to={`/projects/${project.id}`} style={{ display: 'block' }}>
                        <Button variant="outline" style={{ width: '100%', fontSize: '0.9rem' }}>
                            Ver Detalles
                        </Button>
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default ProjectCard;
