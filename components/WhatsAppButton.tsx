'use client';

import { ReactNode } from 'react';
import { trackWhatsAppClick } from '@/lib/analytics';
import { buildWhatsAppHref } from '@/lib/whatsapp';

type WhatsAppButtonProps = {
  phoneNumber: string;
  packageName: string;
  packageSlug?: string;
  firmName: string;
  price: number;
  flatType: string;
  customMessage?: string;
  showDisclaimer?: boolean;
  className?: string;
  icon?: ReactNode;
};

export default function WhatsAppButton({
  phoneNumber,
  packageName,
  packageSlug,
  firmName,
  price,
  flatType,
  customMessage,
  showDisclaimer = true,
  className,
  icon,
}: WhatsAppButtonProps) {
  const formattedPrice = `$${price.toLocaleString()}`;
  const href = buildWhatsAppHref({
    phoneNumber,
    firmName,
    flatType,
    priceText: formattedPrice,
    customMessage,
  });

  const handleClick = () => {
    trackWhatsAppClick({
      firmName,
      packageName,
      packageSlug,
      price,
      flatType,
    });
  };

  return (
    <div>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        onClick={handleClick}
        className={`min-h-[44px] px-4 py-2 bg-[#15803D] hover:bg-[#166534] !text-white rounded-lg font-semibold flex items-center gap-2 whitespace-nowrap transition-colors ${className ?? ''}`}
      >
        {icon ?? (
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none">
            <circle cx="12" cy="12" r="10" fill="#166534" />
            <path
              d="M8 19 8.8 15.9a6.8 6.8 0 1 1 2.7 1.1L8 19Z"
              fill="white"
              fillRule="evenodd"
              clipRule="evenodd"
            />
            <path
              d="M10.2 9.6c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.5 1.2c.1.3 0 .5-.1.6l-.3.3c-.1.1-.2.3 0 .5.2.4.7 1 1.3 1.3.2.1.4.1.5 0l.4-.3c.1-.1.3-.2.6-.1l1.1.5c.3.1.4.3.4.5v.5c0 .2 0 .5-.4.7-.4.2-1.3.4-2.4 0-1-.4-2.3-1.3-3.2-2.3-.9-.9-1.7-2.1-2-3.1-.3-1 .1-1.9.3-2.3Z"
              fill="#15803D"
            />
          </svg>
        )}
        WhatsApp
      </a>
      {showDisclaimer ? (
        <p className="mt-1 text-xs text-[#4B5563]">
          By tapping WhatsApp, you agree to be contacted by {firmName}.
        </p>
      ) : null}
    </div>
  );
}
