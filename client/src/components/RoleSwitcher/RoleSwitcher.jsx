import { useRole } from '../../context/RoleContext';

const ROLE_OPTIONS = [
  { id: 'smm', label: 'Marketing' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'mobile', label: 'Mobile' },
];

const RoleSwitcher = ({ className = '', fullWidth = false }) => {
  const { activeRole, selectRole } = useRole();

  return (
    <div
      role="tablist"
      aria-label="Select portfolio focus role"
      className={`inline-flex items-center p-1 rounded-xl bg-[#0e1538] border border-slate-800 ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      {ROLE_OPTIONS.map((option) => {
        const isActive = activeRole === option.id;
        const isMarketing = option.id === 'smm';
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => selectRole(option.id)}
            className={`${
              fullWidth ? 'flex-1' : ''
            } px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-mono font-medium transition-all duration-200 ${
              isActive
                ? isMarketing
                  ? 'bg-[var(--accent-marketing)] text-white shadow-sm'
                  : 'bg-[var(--accent)] text-[var(--accent-text)] font-semibold shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default RoleSwitcher;
