import { FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import { FiClock, FiMapPin, FiPhone } from 'react-icons/fi';
import { SocialLinkItem, TopBarData } from '@/types/templates.types';

interface TopBarProps {
  data: TopBarData;
}

function TopBarSocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'instagram':
      return <FaInstagram size={17} />;
    case 'facebook':
      return <FaFacebookF size={16} />;
    default:
      return <FaLinkedinIn size={16} />;
  }
}

export function TopBar({ data }: TopBarProps) {
  return (
    <div className="w-full bg-[var(--color-blush)] text-[var(--color-text)] text-[13px] border-b border-[var(--color-border)]/60">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="inline-flex items-center gap-2">
            <FiMapPin size={17} className="text-[var(--color-tertiary)] shrink-0" />
            <span>{data.address}</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-2">
            <FiClock size={17} className="text-[var(--color-tertiary)] shrink-0" />
            <span>{data.hours}</span>
          </span>
        </div>

        <div className="flex items-center gap-5 ml-auto">
          <a
            href={data.phoneHref}
            className="inline-flex items-center gap-2 font-medium text-[var(--color-heading)] hover:text-[var(--color-tertiary)] transition-colors"
          >
            <FiPhone size={17} className="text-[var(--color-tertiary)] shrink-0" />
            <span>{data.phone}</span>
          </a>

          <div className="hidden sm:flex items-center gap-3 text-[var(--color-heading)]">
            {data.socialLinks.map((soc) => (
              <a
                key={soc.id}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={soc.label}
                className="hover:text-[var(--color-tertiary)] transition-colors"
              >
                <TopBarSocialIcon platform={soc.platform} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

