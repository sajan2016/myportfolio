import { cn } from "@/lib/utils";

type TechIconProps = {
  name: string;
  className?: string;
};

const iconClass = "size-7";

export function TechIcon({ name, className }: TechIconProps) {
  const classes = cn(iconClass, className);

  switch (name) {
    case "react":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="1.2">
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );
    case "react-native":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="6.5" y="2" width="11" height="20" rx="2.2" fill="#0B1220" stroke="#61DAFB" strokeWidth="1.4" />
          <rect x="9.2" y="4.2" width="5.6" height="1.2" rx="0.6" fill="#61DAFB" />
          <circle cx="12" cy="19.2" r="0.9" fill="#61DAFB" />
          <text x="12" y="13.4" textAnchor="middle" fontSize="5.2" fill="#61DAFB" fontFamily="ui-sans-serif, system-ui">
            RN
          </text>
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111827" stroke="#E5E7EB" />
          <path d="M8 16V8h1.6l5.2 6.4V8H16v8h-1.5L9.4 9.8V16H8Z" fill="#F8FAFC" />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#3178C6" />
          <path d="M13.2 17.4c.5.8 1.3 1.3 2.5 1.3 1.3 0 2.1-.6 2.1-1.6 0-.9-.5-1.3-1.8-1.8l-.6-.2c-1.8-.7-2.7-1.6-2.7-3.2 0-1.8 1.4-3.1 3.5-3.1 1.5 0 2.6.5 3.3 1.6l-1.6 1c-.4-.6-.9-.9-1.7-.9-.8 0-1.3.4-1.3 1 0 .7.4 1 1.6 1.5l.6.2c2 .8 3 1.7 3 3.4 0 2-1.5 3.3-3.8 3.3-2.1 0-3.4-.9-4.1-2.3l1.6-1.2ZM6 10.3h6.2v1.7H10v6.7H8.1V12H6v-1.7Z" fill="#fff" />
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="3" fill="#F7DF1E" />
          <path d="M13.2 17.6c.4.7 1 1.2 2 1.2 1 0 1.6-.5 1.6-1.2 0-.8-.5-1.1-1.6-1.6l-.5-.2c-1.6-.7-2.4-1.4-2.4-3 0-1.6 1.2-2.8 3.1-2.8 1.3 0 2.3.5 3 1.6l-1.6 1c-.3-.6-.8-.8-1.4-.8-.6 0-1 .3-1 .8 0 .6.4.8 1.4 1.3l.5.2c1.8.8 2.7 1.6 2.7 3.2 0 1.8-1.4 3-3.4 3-1.9 0-3.1-.9-3.7-2.1l1.3-1.6ZM7.2 10.4h2v6.3c0 1.8-.9 2.8-2.6 2.8-.9 0-1.7-.3-2.2-.9l1.2-1.4c.3.3.6.5 1 .5.6 0 .9-.3.9-1.1v-6.2Z" fill="#111827" />
        </svg>
      );
    case "nodejs":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M12 2.15 20.5 7v10L12 21.85 3.5 17V7L12 2.15Z" fill="#3C873A" />
          <path
            d="M8.35 8.15h1.55l2.55 4.55V8.15H14v7.7h-1.5L9.9 11.2v4.65H8.35V8.15Z"
            fill="#F8FAFC"
          />
        </svg>
      );
    case "express":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#111827" stroke="#94A3B8" />
          <text x="12" y="15.2" textAnchor="middle" fontSize="8" fill="#F8FAFC" fontFamily="ui-sans-serif, system-ui">
            Ex
          </text>
        </svg>
      );
    case "api":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" fill="#1E293B" stroke="#67D4FF" />
          <path d="M8 12h8M12 9v6" stroke="#67D4FF" strokeWidth="1.4" />
        </svg>
      );
    case "mongodb":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M12 2.5c2.8 3.4 4.2 6.4 4.2 9.3 0 3.3-1.7 5.8-4.2 7.7-2.5-1.9-4.2-4.4-4.2-7.7 0-2.9 1.4-5.9 4.2-9.3Z" fill="#10B981" />
          <path d="M12 4.2v15.2" stroke="#D1FAE5" strokeWidth="1.1" />
        </svg>
      );
    case "aws":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M6.2 14.8c2.4 1.6 5.2 2.4 8.2 2.4 1.8 0 3.6-.3 5.2-1" stroke="#F59E0B" strokeWidth="1.4" fill="none" />
          <path d="M7 10.2c.4-2.4 2.2-4 4.8-4 2.2 0 3.8 1.1 4.5 2.8.3-.2.7-.3 1.1-.3 1.5 0 2.6 1.2 2.6 2.7 0 1.5-1.2 2.7-2.7 2.7H8.2C6.4 14.1 5 12.7 5 11c0-1.5 1-2.7 2-2.8Z" fill="#F8FAFC" />
        </svg>
      );
    case "github-actions":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#111827" stroke="#E5E7EB" />
          <path d="M8 12.5 10.5 15 16 9.5" stroke="#A78BFA" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case "cicd":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M7 8h7a4 4 0 0 1 0 8H9" stroke="#67D4FF" strokeWidth="1.5" fill="none" />
          <path d="M9 6 6.5 8 9 10M15 14l2.5 2L15 18" stroke="#A78BFA" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case "nginx":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" fill="#009639" />
          <path d="M9 16V8h1.7l3.6 5.2V8H16v8h-1.7L10.7 10.8V16H9Z" fill="#fff" />
        </svg>
      );
    case "llm":
    case "ai":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#111827" />
          <path
            d="M9.3 12h5.2M13.4 8.7 10.6 11.1M13.4 15.3 10.6 12.9"
            stroke="#F8FAFC"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="8.15" cy="12" r="1.7" fill="#F8FAFC" />
          <circle cx="15.7" cy="8.15" r="1.7" fill="#F8FAFC" />
          <circle cx="15.7" cy="15.85" r="1.7" fill="#F8FAFC" />
        </svg>
      );
    case "rag":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M12 3 20 7.5v9L12 21 4 16.5v-9L12 3Z" stroke="#A78BFA" strokeWidth="1.4" fill="#1E1B4B" />
          <path d="M8 12h8M12 8v8" stroke="#C4B5FD" strokeWidth="1.3" />
        </svg>
      );
    case "agents":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="6" y="8" width="12" height="9" rx="3" fill="#1E1B4B" stroke="#A78BFA" />
          <circle cx="10" cy="12.5" r="1" fill="#E9D5FF" />
          <circle cx="14" cy="12.5" r="1" fill="#E9D5FF" />
          <path d="M12 8V5.5M9 5.5h6" stroke="#A78BFA" strokeWidth="1.3" />
        </svg>
      );
    case "mcp":
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <path d="M8 8h8v8H8z" stroke="#67D4FF" strokeWidth="1.4" fill="#0F172A" />
          <path d="M4 12h4M16 12h4M12 4v4M12 16v4" stroke="#A78BFA" strokeWidth="1.4" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={classes} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#1E293B" stroke="#94A3B8" />
        </svg>
      );
  }
}
