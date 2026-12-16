import { useRole } from '../../context/RoleContext';
import { brandConfig, footerData, personalData } from '../../data/portfolioData';

const ROLE_LINKS = [
  { id: 'smm', hash: '#marketing', label: 'Marketing' },
  { id: 'fullstack', hash: '#developer', label: 'Full-Stack' },
  { id: 'mobile', hash: '#mobile', label: 'Mobile' },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { activeRole, selectRole } = useRole();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRoleJump = (roleId) => {
    selectRole(roleId);
    scrollToTop();
  };

  const hasInstagram = personalData.instagram && !personalData.instagram.startsWith('TODO_');

  return (
    <footer className="border-t border-slate-800/80 bg-[#070b1e] py-12 transition-colors">
      <div className="container-site">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/60">
          {/* Brand Wordmark & Tagline */}
          <div className="text-center md:text-left">
            <span className="font-mono text-base font-bold text-white tracking-tight">
              {brandConfig.wordmarkLeft}<span className="text-marketing">.</span>{brandConfig.wordmarkRight}
            </span>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-sm">
              {footerData.tagline}
            </p>
          </div>

          {/* Role Links + Quick Nav */}
          <div className="flex flex-col items-center gap-3">
            <nav aria-label="Role views" className="flex items-center gap-2">
              {ROLE_LINKS.map((role) => (
                <a
                  key={role.id}
                  href={role.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleRoleJump(role.id);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors border ${
                    activeRole === role.id
                      ? 'border-[var(--accent-marketing)] text-marketing bg-[var(--accent-marketing)]/10'
                      : 'border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {role.label}
                </a>
              ))}
            </nav>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 text-xs font-medium text-slate-400">
              {brandConfig.navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2.5">
            {hasInstagram && (
              <a
                href={personalData.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-marketing hover:border-slate-700 transition-all text-sm"
                aria-label="Instagram profile"
              >
                <i className="bi bi-instagram" aria-hidden="true"></i>
              </a>
            )}
            <a
              href={personalData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm"
              aria-label="LinkedIn profile"
            >
              <i className="bi bi-linkedin" aria-hidden="true"></i>
            </a>
            <a
              href={personalData.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm"
              aria-label="Telegram chat"
            >
              <i className="bi bi-telegram" aria-hidden="true"></i>
            </a>
            <a
              href={personalData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-xl bg-[#0e1538] border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-700 transition-all text-sm"
              aria-label="GitHub profile"
            >
              <i className="bi bi-github" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {currentYear} {personalData.name}. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors font-mono text-[11px] uppercase tracking-wider"
          >
            <span>{footerData.backToTopLabel}</span>
            <i className="bi bi-arrow-up text-marketing" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
