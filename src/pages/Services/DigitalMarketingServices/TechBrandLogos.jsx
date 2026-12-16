export function TechBrandLogo({ name, className = "h-7 w-7" }) {
  switch (name) {
    case "Ahrefs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 4L5 27h5.2l2.1-4.8h7.4L21.8 27H27L16 4zm-1.6 13.8l1.6-3.9 1.6 3.9h-3.2z"
            fill="#FF8800"
          />
          <circle cx="24.5" cy="7.5" r="2.5" fill="#1A73E8" />
        </svg>
      );

    case "SEMrush":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M27.5 11.2c-2.3-3.7-6.7-5.7-11.2-5-5 .7-8.9 4.5-9.7 9.4-.4 2.4.1 4.8 1.2 6.8l-3.3 3.4c.2.4 3.5.7 5.6-.3 1.8 1.1 3.9 1.7 6.2 1.5 6-.4 11-5.1 11.7-11 .2-1.7 0-3.4-.5-4.8z"
            fill="#FF642D"
          />
          <circle cx="17.5" cy="15.5" r="4.2" fill="#FFF" />
          <circle cx="18.2" cy="15.2" r="2" fill="#FF642D" />
        </svg>
      );

    case "Moz":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M5 24V8h4.4l6.6 8.2L22.6 8H27v16h-4.2V14.4L16 22.5l-6.8-8.1V24H5z"
            fill="#0077CC"
          />
        </svg>
      );

    case "Screaming Frog":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="17" r="9.5" fill="#2EB82E" />
          <circle cx="11.5" cy="10.5" r="3.5" fill="#2EB82E" />
          <circle cx="20.5" cy="10.5" r="3.5" fill="#2EB82E" />
          <circle cx="11.5" cy="10.5" r="1.6" fill="#0D1117" />
          <circle cx="20.5" cy="10.5" r="1.6" fill="#0D1117" />
          <path
            d="M11 19.5c1.5 2 8.5 2 10 0"
            stroke="#0D1117"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "Google Search Console":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="6" y="18" width="4" height="8" rx="1.5" fill="#4285F4" />
          <rect x="12.5" y="13" width="4" height="13" rx="1.5" fill="#FBBC05" />
          <rect x="19" y="8" width="4" height="18" rx="1.5" fill="#34A853" />
          <circle cx="24" cy="22" r="4.5" fill="#EA4335" />
          <path d="M27.2 25.2l2.3 2.3" stroke="#EA4335" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case "Google Analytics":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="21" y="5" width="5" height="22" rx="2.5" fill="#F9AB00" />
          <rect x="13.5" y="12" width="5" height="15" rx="2.5" fill="#E37400" />
          <circle cx="8.5" cy="24.5" r="2.7" fill="#E37400" />
        </svg>
      );

    case "Google Tag Manager":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 4L5 15l4.2 4.2L20.2 8.2 16 4z" fill="#8AB4F8" />
          <path d="M16 4l11 11-4.2 4.2L11.8 8.2 16 4z" fill="#4285F4" />
          <path d="M16 28l-6.8-6.8 4.2-4.2L16 19.6l2.6-2.6 4.2 4.2L16 28z" fill="#246FDB" />
          <circle cx="16" cy="24" r="2.3" fill="#8AB4F8" />
        </svg>
      );

    case "Looker Studio":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="14" cy="10" r="3.5" stroke="#669DF6" strokeWidth="2.5" fill="none" />
          <circle cx="11" cy="18" r="2.5" stroke="#4285F4" strokeWidth="2.5" fill="none" />
          <circle cx="20" cy="19" r="6" stroke="#4285F4" strokeWidth="3" fill="none" />
        </svg>
      );

    case "Microsoft Clarity":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M4.5 16c2.8-5 7-7.5 11.5-7.5S24.7 11 27.5 16c-2.8 5-7 7.5-11.5 7.5S7.3 21 4.5 16z"
            fill="#0078D4"
          />
          <circle cx="16" cy="16" r="4.5" fill="#50E6FF" />
          <circle cx="16" cy="16" r="2" fill="#003B73" />
        </svg>
      );

    case "Google Ads":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M6.3 23.8l7.6-15.4a2.7 2.7 0 014.8 2.4L11.1 26.2a2.7 2.7 0 01-4.8-2.4z" fill="#FBBC05" />
          <path d="M25.7 23.8l-7.6-15.4a2.7 2.7 0 00-4.8 2.4l7.6 15.4a2.7 2.7 0 004.8-2.4z" fill="#4285F4" />
          <circle cx="8.5" cy="24.8" r="2.8" fill="#34A853" />
        </svg>
      );

    case "Meta Ads Manager":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M11.2 10.5c-3.3 0-5.7 2.8-5.7 6.3 0 2.9 1.7 4.7 4 4.7 2.2 0 3.8-1.8 6.5-6.2 2.7 4.4 4.3 6.2 6.5 6.2 2.3 0 4-1.8 4-4.7 0-3.5-2.4-6.3-5.7-6.3-2.1 0-3.6 1.3-4.8 3.2-1.2-1.9-2.7-3.2-4.8-3.2z"
            stroke="#0081FB"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "LinkedIn Campaign Manager":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="5" fill="#0A66C2" />
          <circle cx="10.2" cy="10.5" r="1.7" fill="#FFF" />
          <rect x="8.7" y="13.8" width="3" height="9.2" rx="0.6" fill="#FFF" />
          <path
            d="M14.5 13.8h2.8v1.3c.6-.9 1.7-1.6 3.1-1.6 2.5 0 3.9 1.6 3.9 4.5v5h-3v-4.4c0-1.4-.6-2.3-1.8-2.3-1.2 0-2 .8-2 2.3V23h-3v-9.2z"
            fill="#FFF"
          />
        </svg>
      );

    case "Microsoft Advertising":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="5" y="5" width="10" height="10" rx="1.5" fill="#F25022" />
          <rect x="17" y="5" width="10" height="10" rx="1.5" fill="#7FBA00" />
          <rect x="5" y="17" width="10" height="10" rx="1.5" fill="#00A4EF" />
          <rect x="17" y="17" width="10" height="10" rx="1.5" fill="#FFB900" />
        </svg>
      );

    case "Hootsuite":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M6 12c0-3.5 4.5-6 10-6s10 2.5 10 6v6c0 4.5-4.5 8-10 8s-10-3.5-10-8v-6z"
            fill="#FF4C29"
          />
          <circle cx="12" cy="14" r="3" fill="#FFF" />
          <circle cx="20" cy="14" r="3" fill="#FFF" />
          <circle cx="12" cy="14" r="1.4" fill="#0D1117" />
          <circle cx="20" cy="14" r="1.4" fill="#0D1117" />
          <path d="M14 18.5h4l-2 3-2-3z" fill="#FFD166" />
        </svg>
      );

    case "Buffer":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M16 5L5 10.5 16 16l11-5.5L16 5z" fill="#38BDF8" />
          <path d="M5 16l11 5.5L27 16l-2.8-1.4L16 18.7l-8.2-4.1L5 16z" fill="#60A5FA" />
          <path d="M5 21.5L16 27l11-5.5-2.8-1.4L16 24.2l-8.2-4.1L5 21.5z" fill="#818CF8" />
        </svg>
      );

    case "Meta Business Suite":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="5" y="6" width="22" height="20" rx="5" fill="#0081FB" />
          <path
            d="M11.5 13c-2.1 0-3.5 1.8-3.5 3.9 0 1.8 1 2.9 2.4 2.9 1.4 0 2.4-1.1 4.1-3.9 1.7 2.8 2.7 3.9 4.1 3.9 1.4 0 2.4-1.1 2.4-2.9 0-2.1-1.4-3.9-3.5-3.9-1.3 0-2.2.8-3 2-.8-1.2-1.7-2-3-2z"
            stroke="#FFF"
            strokeWidth="2.1"
            fill="none"
          />
        </svg>
      );

    case "Canva":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="canva-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#00C4CC" />
              <stop offset="100%" stopColor="#7D2AE8" />
            </linearGradient>
          </defs>
          <circle cx="16" cy="16" r="12" fill="url(#canva-g)" />
          <path
            d="M20.2 12.6a4.8 4.8 0 100 6.8"
            stroke="#FFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "ChatGPT":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" fill="#10A37F" />
          <path
            d="M16 9l6 3.5v7L16 23l-6-3.5v-7L16 9z"
            stroke="#FFF"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="16" cy="16" r="2.2" fill="#FFF" />
        </svg>
      );

    case "Gemini":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gemini-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="55%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            d="M16 4c1.6 6.4 5.6 10.4 12 12-6.4 1.6-10.4 5.6-12 12-1.6-6.4-5.6-10.4-12-12 6.4-1.6 10.4-5.6 12-12z"
            fill="url(#gemini-g)"
          />
        </svg>
      );

    case "Jasper":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="5" y="5" width="22" height="22" rx="6" fill="#FF5733" />
          <path
            d="M19 10v8.5a3.5 3.5 0 01-7 0"
            stroke="#FFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="19" cy="10" r="1.5" fill="#FFF" />
        </svg>
      );

    case "Grammarly":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" fill="#15C39A" />
          <path
            d="M20.5 13a5.5 5.5 0 10.2 6h-4"
            stroke="#FFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "Surfer SEO":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" fill="#FF5A36" />
          <path
            d="M8.5 18c2-3.5 4.5-5 7.5-5 2.5 0 4 1.5 5.5 3 1.2 1.2 2.2 1.5 3.5 1.5"
            stroke="#FFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M9.5 21.5c2-2 4.5-2.5 7-2.5s4.5.8 6.5 2"
            stroke="#FFE0B2"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "HubSpot":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="18" cy="16" r="4.5" stroke="#FF7A59" strokeWidth="2.6" fill="none" />
          <circle cx="18" cy="7" r="2.2" fill="#FF7A59" />
          <circle cx="9.5" cy="21" r="2.6" fill="#FF7A59" />
          <circle cx="25" cy="22" r="2" fill="#FF7A59" />
          <path
            d="M18 9.2v2.3M14 18.2l-2.5 1.5M21.8 18.8l2 1.8"
            stroke="#FF7A59"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Mailchimp":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="11.5" fill="#FFE01B" />
          <circle cx="13" cy="15" r="1.4" fill="#241C15" />
          <circle cx="19" cy="15" r="1.4" fill="#241C15" />
          <path
            d="M12.5 19.5c1.5 1.5 5.5 1.5 7 0"
            stroke="#241C15"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M10 11.5c2-1.5 9-1.5 12 0" stroke="#241C15" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "ActiveCampaign":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="5" y="5" width="22" height="22" rx="5" fill="#356AE6" />
          <path
            d="M11.5 10.5l9 5.5-9 5.5"
            stroke="#FFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "Zoho CRM":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="10" width="6" height="12" rx="1.5" fill="#E42527" />
          <rect x="10.5" y="10" width="6" height="12" rx="1.5" fill="#089949" />
          <rect x="17" y="10" width="6" height="12" rx="1.5" fill="#226DB4" />
          <rect x="23.5" y="10" width="4.5" height="12" rx="1.5" fill="#F9B21D" />
        </svg>
      );

    case "Hotjar":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M18.5 5c1 4.5-3 6.5-3 10 0 1.6 1 2.8 2.3 3.2-.5-2 .8-3.8 2.7-4.8 2.2 2.2 3.5 5 3.5 7.8 0 4.3-3.6 7.3-8 7.3s-8-3-8-7.3c0-3.5 2-6.5 4.8-9 2.2-2 3.8-4.1 5.7-7.2z"
            fill="#FD3A5C"
          />
        </svg>
      );

    case "Optimizely":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="9.5" stroke="#0037FF" strokeWidth="4.2" fill="none" />
          <circle cx="22.5" cy="9.5" r="2.8" fill="#6C8EFF" />
        </svg>
      );

    case "VWO":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M6 9l6.5 14L16 14l3.5 9L26 9"
            stroke="#7C3AED"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="26" cy="9" r="2" fill="#EC4899" />
        </svg>
      );

    default:
      return null;
  }
}
