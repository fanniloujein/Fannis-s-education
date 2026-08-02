import clsx from "clsx";

interface LogoProps {
  className?: string;
  variant?: "default" | "light"; // "light" pour fonds sombres
  iconOnly?: boolean;
}

/**
 * Logo "Fanni's Education" : un livre ouvert dont les pages se prolongent
 * en une courbe qui forme le "chapeau" d'un diplôme, surmonté d'une
 * étincelle — la rencontre entre lecture, apprentissage et déclic pédagogique.
 */
export default function Logo({ className, variant = "default", iconOnly = false }: LogoProps) {
  const inkColor = variant === "light" ? "#FFFDF7" : "#1E3A8A";
  const accentColor = "#F5B93E";

  return (
    <div className={clsx("flex items-center gap-2.5", className)}>
      <svg width="38" height="38" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* Livre ouvert */}
        <path
          d="M6 13.5C6 12.1 7.1 11 8.5 11c4.8 0 9 1.6 12.5 4.6V33c-3.5-3-7.7-4.6-12.5-4.6C7.1 28.4 6 27.3 6 25.9V13.5Z"
          stroke={inkColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M38 13.5c0-1.4-1.1-2.5-2.5-2.5-4.8 0-9 1.6-12.5 4.6V33c3.5-3 7.7-4.6 12.5-4.6 1.4 0 2.5-1.1 2.5-2.5V13.5Z"
          stroke={inkColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M22 15.6V33" stroke={inkColor} strokeWidth="2.4" strokeLinecap="round" />
        {/* Étincelle d'apprentissage */}
        <path
          d="M22 3v3.4M22 3l-2.1 3.6M22 3l2.1 3.6"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="22" cy="9.4" r="2.1" fill={accentColor} />
      </svg>

      {!iconOnly && (
        <span className="font-display text-xl font-bold leading-none tracking-tight">
          <span className={variant === "light" ? "text-white" : "text-navy-500"}>Fanni&apos;s</span>{" "}
          <span className={variant === "light" ? "text-amber-200" : "text-navy-400"}>Education</span>
        </span>
      )}
    </div>
  );
}
