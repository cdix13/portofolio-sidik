import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { profile } from '../../data/profile';
import { useLanguage } from '../../context/LanguageContext';

const socialLinks = [
  { icon: FiGithub, href: profile.social.github, label: 'GitHub' },
  { icon: FiLinkedin, href: profile.social.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
];

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-800 border-t border-zinc-800">
      <div className="container-custom section-padding !py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1 text-zinc-400">
            <span>{t('footer.builtWith')}</span>
            <FiHeart className="w-4 h-4 text-red-500" />
            <span>{t('footer.by')} {profile.name}</span>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-zinc-400 hover:text-blue-400 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>

          <p className="text-zinc-500 text-sm">
            &copy; {currentYear} {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
}
