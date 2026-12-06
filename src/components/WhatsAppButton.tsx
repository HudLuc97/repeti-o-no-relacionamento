import React from 'react';
import { buildWhatsAppUrl } from '../data/landingContent';

interface WhatsAppButtonProps {
  label: string;
  message?: string;
  variant?: 'primary' | 'compact' | 'header';
  className?: string;
  showIcon?: boolean;
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 3.5A11.8 11.8 0 0 0 .2 11.9c0 2.1.6 4.2 1.6 6L0 24l6.3-1.7a11.9 11.9 0 0 0 5.6 1.4h.1A11.9 11.9 0 0 0 20.5 3.5zM12 21.6a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.6zm5.4-7.3c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4 14.6 14.6 0 0 0 5.6 4.9c2.1.9 2.9 1 3.9.8a3.3 3.3 0 0 0 2.2-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  label,
  message,
  variant = 'primary',
  className = '',
  showIcon = true,
}) => {
  const href = buildWhatsAppUrl(message);

  const variantClasses = {
    primary:
      'px-6 py-4 text-[15px] font-semibold tracking-tight rounded-xl bg-[#25D366] text-[#052310] hover:bg-[#2EE372] shadow-[0_14px_34px_rgba(37,211,102,0.22)] hover:shadow-[0_18px_40px_rgba(37,211,102,0.32)]',
    compact:
      'px-5 py-3 text-sm font-semibold rounded-xl bg-[#25D366] text-[#052310] hover:bg-[#2EE372] shadow-[0_10px_28px_rgba(37,211,102,0.20)]',
    header:
      'px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#25D366] text-[#052310] hover:bg-[#2EE372] shadow-[0_6px_20px_rgba(37,211,102,0.18)]',
  }[variant];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E4C288] ${variantClasses} ${className}`}
    >
      {showIcon && <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />}
      <span>{label}</span>
    </a>
  );
};
