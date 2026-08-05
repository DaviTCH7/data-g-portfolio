import { Facebook, Instagram, Youtube } from 'lucide-react';
import type { Dictionary } from '@/lib/types';

const SOCIALS = [
  { href: 'https://www.facebook.com/DataGVideographer/', label: 'Facebook', Icon: Facebook },
  { href: 'https://www.youtube.com/channel/UCXNve4AwLzbQTPfVcNwlagw', label: 'YouTube', Icon: Youtube },
  { href: 'https://www.instagram.com/cameramen_videographer', label: 'Instagram', Icon: Instagram },
];

export default function Footer({ dict }: { dict: Dictionary }) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-line bg-black py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <span className="font-heading text-lg font-extrabold tracking-tightest text-ink">
            DATA<span className="text-gold">G</span>
          </span>
          <p className="mt-2 max-w-xs text-sm text-mute">{dict.footer.tagline}</p>
        </div>

        <div className="flex flex-col items-center gap-3 md:items-start">
          <span className="text-xs font-semibold uppercase tracking-wide text-mute">
            {dict.footer.social}
          </span>
          <div className="flex items-center gap-3">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                data-cursor-active
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-gold hover:text-gold"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="text-xs text-mute">
          <p>{dict.footer.location}</p>
          <p className="mt-1">
            © {year} Data G. {dict.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
