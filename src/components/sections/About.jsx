import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar } from 'react-icons/fi';
import SectionTitle from '../ui/SectionTitle';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  const stats = [
    { label: t('about.stats.yearsExp'), value: '10+' },
    { label: t('about.stats.companies'), value: '4' },
    { label: t('about.stats.technologies'), value: '15+' },
  ];

  return (
    <section id="about" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionTitle
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl transform rotate-6" />
              {/* Image container */}
              <div className="absolute inset-0 bg-dark-700 rounded-2xl overflow-hidden border-2 border-zinc-700">
                {/* Placeholder - replace with actual image */}
                <div className="w-full h-full flex items-center justify-center bg-dark-800">
                  <span className="text-6xl font-bold text-blue-500">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                {/* Uncomment below and add your image */}
                {/* <img
                  src="/assets/profile.jpg"
                  alt={profile.name}
                  className="w-full h-full object-cover"
                /> */}
              </div>
            </div>
          </motion.div>

          {/* About Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xl text-zinc-300 mb-4">
              {t('about.intro')}
            </p>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              {t('about.description')}
            </p>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-zinc-400">
                <FiMapPin className="text-blue-400" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <FiCalendar className="text-blue-400" />
                <span>{t('about.since')}</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-4 bg-dark-800 rounded-xl border border-zinc-800"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-500">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
