import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

const projectKeys = ['ecommerce', 'crm', 'dashboard', 'monitoring'];

function ProjectCard({ project, index, t, projectKey }) {
  const title = t(`projects.items.${projectKey}.title`) || project.title;
  const description = t(`projects.items.${projectKey}.description`) || project.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-dark-800 rounded-xl p-6 border border-zinc-800 hover:border-blue-500/30 transition-all hover:shadow-xl hover:shadow-blue-500/5"
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
        <FiFolder className="w-6 h-6 text-blue-400" />
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-zinc-100 mb-2 group-hover:text-blue-400 transition-colors">
        {title}
      </h3>

      {/* Description */}
      <p className="text-zinc-400 mb-4 leading-relaxed">
        {description}
      </p>

      {/* Tech Stack */}
      <div className="flex flex-wrap gap-2 mb-4">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 text-xs font-medium bg-dark-700 text-zinc-400 rounded-full"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
        >
          <FiExternalLink className="w-4 h-4" />
          <span>View Project</span>
        </a>
      )}
    </motion.div>
  );
}

export default function Projects() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title={t('projects.title')}
          subtitle={t('projects.subtitle')}
        />

        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {profile.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              t={t}
              projectKey={projectKeys[index]}
            />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-zinc-400 mb-4">
            {t('projects.viewMore')}
          </p>
          <Button href={profile.social.github} variant="secondary" icon={FiGithub}>
            {t('projects.viewGithub')}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
