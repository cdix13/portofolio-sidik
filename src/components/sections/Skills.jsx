import { motion } from 'framer-motion';
import {
  SiReact, SiVuedotjs, SiTypescript, SiJavascript, SiHtml5, SiCss3,
  SiTailwindcss, SiNodedotjs, SiRubyonrails, SiDjango, SiLaravel,
  SiGraphql, SiGit, SiDocker
} from 'react-icons/si';
import { FiActivity } from 'react-icons/fi';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

const iconMap = {
  react: SiReact,
  vuejs: SiVuedotjs,
  typescript: SiTypescript,
  javascript: SiJavascript,
  html5: SiHtml5,
  css3: SiCss3,
  tailwind: SiTailwindcss,
  nodejs: SiNodedotjs,
  rails: SiRubyonrails,
  django: SiDjango,
  laravel: SiLaravel,
  graphql: SiGraphql,
  git: SiGit,
  docker: SiDocker,
  datadog: FiActivity,
};

function SkillCard({ skill, index }) {
  const Icon = iconMap[skill.icon] || FiActivity;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
      className="flex flex-col items-center gap-3 p-4 bg-dark-800 rounded-xl border border-zinc-800 hover:border-blue-500/50 transition-all"
    >
      <Icon className="w-8 h-8 text-blue-400" />
      <span className="text-sm text-zinc-300 font-medium">{skill.name}</span>
    </motion.div>
  );
}

function SkillCategory({ title, skills, delay = 0 }) {
  return (
    <Card delay={delay} hover={false}>
      <h3 className="text-lg font-semibold text-zinc-100 mb-6">{title}</h3>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
        {skills.map((skill, index) => (
          <SkillCard key={skill.name} skill={skill} index={index} />
        ))}
      </div>
    </Card>
  );
}

export default function Skills() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <SectionTitle
          title={t('skills.title')}
          subtitle={t('skills.subtitle')}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <SkillCategory
            title={t('skills.categories.frontend')}
            skills={profile.skills.frontend}
            delay={0}
          />
          <SkillCategory
            title={t('skills.categories.backend')}
            skills={profile.skills.backend}
            delay={0.1}
          />
          <SkillCategory
            title={t('skills.categories.tools')}
            skills={profile.skills.tools}
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}
