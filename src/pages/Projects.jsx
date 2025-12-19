import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import SEO from '../components/common/SEO';
import { projects } from '../data/projects';
import ProjectCard from '../components/projects/ProjectCard';
import styles from './Projects.module.css';

const Projects = () => {
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');

    const categories = ['All', ...new Set(projects.map(p => p.category))];

    const filteredProjects = projects.filter(project => {
        const matchCategory = filter === 'All' || project.category === filter;
        const matchSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            project.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchCategory && matchSearch;
    });

    return (
        <div className="container">
            <SEO
                title="Mis Proyectos"
                description="Explora más de 20 aplicaciones web especializadas, juegos y sistemas de gestión."
            />
            <div className={styles.header}>
                <h1 className={styles.title}>Mis Startups y Proyectos</h1>
                <p className={styles.subtitle}>
                    Una colección de más de 20 aplicaciones personalizadas desarrolladas con tecnologías modernas.
                </p>
            </div>

            <div className={styles.controls}>
                <div className={styles.categories}>
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`${styles.categoryBtn} ${filter === cat ? styles.active : cat === 'Todos' && filter === 'All' ? styles.active : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat === 'All' ? 'Todos' : cat}
                        </button>
                    ))}
                </div>

                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} size={20} />
                    <input
                        type="text"
                        placeholder="Buscar proyectos..."
                        className={styles.searchInput}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <motion.div
                layout
                className={styles.grid}
            >
                {filteredProjects.map(project => (
                    <motion.div
                        layout
                        key={project.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <ProjectCard project={project} />
                    </motion.div>
                ))}
            </motion.div>

            {filteredProjects.length === 0 && (
                <div className={styles.emptyState}>
                    <p>No se encontraron proyectos con esos criterios.</p>
                </div>
            )}
        </div>
    );
};

export default Projects;
