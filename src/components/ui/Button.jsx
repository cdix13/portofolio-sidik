export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className = '',
  icon: Icon
}) {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300";

  const variants = {
    primary: "bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40",
    secondary: "bg-dark-700 hover:bg-dark-600 text-zinc-100 border border-zinc-700 hover:border-zinc-600",
    ghost: "text-zinc-400 hover:text-zinc-100 hover:bg-dark-700",
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={styles} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
        {Icon && <Icon className="w-5 h-5" />}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={styles}>
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </button>
  );
}
