import { WovenPattern } from "./WovenPattern";

type Tone = "white" | "offwhite" | "tint" | "dark";

const tones: Record<Tone, string> = {
  white: "bg-white",
  offwhite: "bg-offwhite",
  tint: "bg-tint",
  dark: "bg-forest text-offwhite",
};

/** Page section with consistent vertical rhythm and background tone. */
export function Section({
  tone = "white",
  id,
  className = "",
  children,
  weave = false,
  ...rest
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: React.ReactNode;
  /** Adds the woven motif (dark sections) */
  weave?: boolean;
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <section id={id} className={`relative isolate overflow-hidden py-16 sm:py-20 lg:py-24 ${tones[tone]} ${className}`} {...rest}>
      {weave && (
        <WovenPattern
          tone={tone === "dark" ? "dark" : "light"}
          className="absolute -right-24 -bottom-24 -z-10 w-[26rem] sm:w-[34rem]"
        />
      )}
      <div className="container-site">{children}</div>
    </section>
  );
}

/** Section heading: optional eyebrow, H2, optional intro, leaf accent rule. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  onDark = false,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  onDark?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow mb-3 ${onDark ? "text-leaf-300" : "text-leaf-600"}`}>{eyebrow}</p>}
      <Tag
        className={`${Tag === "h1" ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl sm:text-3xl lg:text-[2.25rem]"} leading-tight font-semibold ${
          onDark ? "text-white" : "text-charcoal"
        }`}
      >
        {title}
      </Tag>
      <span className={`accent-rule mt-5 ${center ? "mx-auto block" : "block"}`} aria-hidden="true" />
      {intro && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${onDark ? "text-offwhite/80" : "text-grey"}`}>{intro}</p>}
    </div>
  );
}
