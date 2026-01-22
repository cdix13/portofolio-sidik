import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

const whatsappNumber = '6285659691189';

export default function Contact() {
  const { t, language } = useLanguage();

  const whatsappMessage = encodeURIComponent(
    language === 'id'
      ? 'Halo Sidik, saya menemukan portfolio Anda dan ingin terhubung!'
      : 'Hi Sidik, I found your portfolio and would like to connect!'
  );

  const contactInfo = [
    {
      icon: FiMail,
      label: t('contact.labels.email'),
      value: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: FiPhone,
      label: t('contact.labels.phone'),
      value: profile.phone,
      href: `tel:${profile.phone}`,
    },
    {
      icon: FiMapPin,
      label: t('contact.labels.location'),
      value: profile.location,
      href: null,
    },
  ];

  const socialLinks = [
    { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
    { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
    { icon: FaWhatsapp, href: `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`, label: 'WhatsApp' },
  ];

  return (
    <section id="contact" className="section-padding bg-dark-800/50">
      <div className="container-custom">
        <SectionTitle
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-zinc-100 mb-6">
              {t('contact.workTogether')}
            </h3>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              {t('contact.description')}
            </p>

            {/* Contact Details */}
            <div className="space-y-4 mb-8">
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm text-zinc-500">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-zinc-100 hover:text-blue-400 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-zinc-100">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-lg bg-dark-700 flex items-center justify-center text-zinc-400 hover:text-blue-400 hover:bg-dark-600 transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form className="bg-dark-800 rounded-xl p-6 border border-zinc-800">
              <div className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">
                    {t('contact.labels.name')}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full px-4 py-3 bg-dark-700 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder={t('contact.placeholders.name')}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">
                    {t('contact.labels.email')}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 bg-dark-700 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder={t('contact.placeholders.email')}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">
                    {t('contact.labels.message')}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-700 border border-zinc-700 rounded-lg text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder={t('contact.placeholders.message')}
                  />
                </div>
                <Button
                  variant="primary"
                  className="w-full"
                  icon={FiSend}
                  onClick={(e) => {
                    e.preventDefault();
                    window.location.href = `mailto:${profile.email}`;
                  }}
                >
                  {t('contact.buttons.send')}
                </Button>
                <div className="relative flex items-center justify-center my-2">
                  <div className="border-t border-zinc-700 w-full"></div>
                  <span className="bg-dark-800 px-4 text-zinc-500 text-sm absolute">{t('contact.buttons.or')}</span>
                </div>
                <a
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 bg-green-600 hover:bg-green-700 text-white"
                >
                  <FaWhatsapp className="w-5 h-5" />
                  {t('contact.buttons.whatsapp')}
                </a>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
