import { motion } from 'framer-motion';
import { FiBriefcase, FiMapPin } from 'react-icons/fi';
import SectionTitle from '../ui/SectionTitle';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

const achievementKeys = {
  1: 'mekari',
  2: 'rukita',
  3: 'pomonaFe',
  4: 'pomonaBe',
  5: 'butik',
};

function TimelineItem({ experience, index, isLast, t }) {
  const achievements = t(`experience.achievements.${achievementKeys[experience.id]}`) || experience.achievements;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-12 group"
    >
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[11px] top-8 bottom-0 w-px bg-zinc-800 group-hover:bg-blue-500/50 transition-colors" />
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 top-1 w-6 h-6 rounded-full border-2 border-blue-500 bg-dark-900 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-blue-500" />
      </div>

      {/* Content */}
      <div className="bg-dark-800 rounded-xl p-6 border border-zinc-800 hover:border-blue-500/30 transition-colors">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
          <div>
            <h3 className="text-xl font-semibold text-zinc-100">
              {experience.role}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <FiBriefcase className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 font-medium">{experience.company}</span>
            </div>
          </div>
          {experience.current && (
            <span className="px-3 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-full">
              {t('experience.current')}
            </span>
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-zinc-500">
          <span>{experience.period}</span>
          <div className="flex items-center gap-1">
            <FiMapPin className="w-4 h-4" />
            <span>{experience.location}</span>
          </div>
        </div>

        {/* Achievements */}
        <ul className="space-y-2">
          {achievements.map((achievement, i) => (
            <li key={i} className="flex items-start gap-2 text-zinc-400">
              <span className="text-blue-500 mt-1.5">&#8226;</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionTitle
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <div className="max-w-3xl mx-auto">
          {profile.experience.map((exp, index) => (
            <TimelineItem
              key={exp.id}
              experience={exp}
              index={index}
              isLast={index === profile.experience.length - 1}
              t={t}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
