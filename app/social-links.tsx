import SocialIcon from "./social-icons";
import { socialPlatforms } from "./social-platforms";

const tones = {
  light: {
    list: "border-line",
    link: "border-line text-ink",
    icon: "border-line group-hover:border-ink group-hover:bg-ink group-hover:text-white [--icon-contrast:var(--xp-white)] group-hover:[--icon-contrast:var(--xp-ink)]",
    hint: "text-graphite group-hover:text-ink",
  },
  // On a band surface, such as the footer.
  dark: {
    list: "border-band-line",
    link: "border-band-line text-band-fg",
    icon: "border-band-outline group-hover:border-band-fg group-hover:bg-band-fg group-hover:text-band [--icon-contrast:var(--band)] group-hover:[--icon-contrast:var(--band-fg)]",
    hint: "text-band-muted group-hover:text-band-fg",
  },
};

// One row per network: round icon, name and an arrow that slides on hover.
export default function SocialLinks({ links, tone = "light" }: { links?: Record<string, string>; tone?: keyof typeof tones }) {
  if (!links) return null;
  const visible = socialPlatforms.filter(({ key }) => links[key]);
  if (visible.length === 0) return null;
  const styles = tones[tone];
  return (
    <ul aria-label="Redes sociales" className={`m-0 grid list-none gap-x-8 border-t p-0 sm:grid-cols-2 ${styles.list}`}>
      {visible.map(({ key, label }) => (
        <li key={key}>
          <a className={`group flex items-center gap-4 border-b py-3.5 transition-colors ${styles.link}`}
            href={links[key]} rel="noopener noreferrer" target="_blank">
            <span aria-hidden="true" className={`flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors ${styles.icon}`}>
              <SocialIcon className="size-[18px]" platform={key} />
            </span>
            <span className="flex-1 text-base font-medium">{label}</span>
            <span aria-hidden="true" className={`font-mono text-lg transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${styles.hint}`}>↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
