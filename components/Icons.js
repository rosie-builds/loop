const S = ({ size = 22, sw = 1.8, fill = 'none', children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill}
    stroke="currentColor"
    strokeWidth={sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...rest}
  >
    {children}
  </svg>
);

export const Bell = (p) => (
  <S {...p}>
    <path d="M6.2 9.3a5.8 5.8 0 0 1 11.6 0c0 3.6 1.3 4.9 1.9 5.5H4.3c.6-.6 1.9-1.9 1.9-5.5Z" />
    <path d="M10 18.4a2 2 0 0 0 4 0" />
  </S>
);

export const Heart = ({ filled = false, ...p }) => (
  <S {...p} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20.2s-7.2-4.4-7.2-9.6A4.1 4.1 0 0 1 12 7.7a4.1 4.1 0 0 1 7.2 2.9c0 5.2-7.2 9.6-7.2 9.6Z" />
  </S>
);

export const Search = (p) => (
  <S {...p}>
    <circle cx="11" cy="11" r="6.6" />
    <path d="m16 16 4.2 4.2" />
  </S>
);

export const Sliders = (p) => (
  <S {...p}>
    <path d="M4 7.5h9M17.5 7.5H20M4 12h3.5M11.5 12H20M4 16.5h11M19 16.5h1" />
    <circle cx="15" cy="7.5" r="2" />
    <circle cx="9.2" cy="12" r="2" />
    <circle cx="16.5" cy="16.5" r="2" />
  </S>
);

export const Handbag = (p) => (
  <S {...p}>
    <path d="M4.8 9.6h14.4l1 8.4a2.2 2.2 0 0 1-2.2 2.5H6a2.2 2.2 0 0 1-2.2-2.5l1-8.4Z" />
    <path d="M8.6 9.6V7.8a3.4 3.4 0 0 1 6.8 0v1.8" />
  </S>
);

export const Cap = (p) => (
  <S {...p}>
    <path d="M6.2 14.4a5.8 5.8 0 0 1 11.6 0" />
    <path d="M6.2 14.4h9.6a4.1 4.1 0 0 1 4.1 4.1H9.4a3.2 3.2 0 0 1-3.2-3.2v-.9Z" />
    <path d="M12 8.9V7.3" />
  </S>
);

export const Ring = (p) => (
  <S {...p}>
    <circle cx="12" cy="14.6" r="5.4" />
    <path d="m12 4.4 2.7 3.4h-5.4L12 4.4Z" />
  </S>
);

export const Shades = (p) => (
  <S {...p}>
    <rect x="2.6" y="9.4" width="7.4" height="6" rx="3" />
    <rect x="14" y="9.4" width="7.4" height="6" rx="3" />
    <path d="M10 11.4h4" />
    <path d="M2.6 11.2 4.4 9M21.4 11.2 19.6 9" />
  </S>
);

export const Belt = (p) => (
  <S {...p}>
    <rect x="2.6" y="9.2" width="18.8" height="5.6" rx="1.4" />
    <rect x="9.6" y="8" width="4.6" height="8" rx="1.2" />
    <path d="M11.9 10.4v3.2" />
  </S>
);

export const Home = ({ active = false, ...p }) => (
  <S {...p} fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'}>
    <path d="M4 10.4 12 4l8 6.4V19a1.6 1.6 0 0 1-1.6 1.6h-3.6v-5.9H9.2v5.9H5.6A1.6 1.6 0 0 1 4 19v-8.6Z" />
  </S>
);

export const PlusCircle = (p) => (
  <S {...p}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 8.4v7.2M8.4 12h7.2" />
  </S>
);

export const Bag = (p) => (
  <S {...p}>
    <path d="M7 8.6h10l.9 9.6a1.8 1.8 0 0 1-1.8 2H7.9a1.8 1.8 0 0 1-1.8-2L7 8.6Z" />
    <path d="M9.4 8.6V7a2.6 2.6 0 0 1 5.2 0v1.6" />
  </S>
);

export const Person = ({ active = false, ...p }) => (
  <S {...p} fill={active ? 'currentColor' : 'none'} stroke={active ? 'none' : 'currentColor'}>
    <circle cx="12" cy="8.4" r="3.6" />
    <path d="M5.2 20.4a6.8 6.8 0 0 1 13.6 0Z" />
  </S>
);

export const ArrowRight = (p) => (
  <S {...p}>
    <path d="M4.5 12h14.5M13.4 6.4 19 12l-5.6 5.6" />
  </S>
);

export const ArrowLeft = (p) => (
  <S {...p}>
    <path d="M19.5 12H5M10.6 17.6 5 12l5.6-5.6" />
  </S>
);

export const Check = (p) => (
  <S {...p}>
    <path d="m5 12.6 4.6 4.6L19 7.4" />
  </S>
);

export const Minus = (p) => (
  <S {...p}>
    <path d="M6 12h12" />
  </S>
);

export const Plus = (p) => (
  <S {...p}>
    <path d="M12 6v12M6 12h12" />
  </S>
);

export const Wave = (p) => (
  <S size={24} sw={2} {...p}>
    <path d="M9 11.4V6.3a1.35 1.35 0 0 1 2.7 0v4.6m0-5.2V5.1a1.35 1.35 0 0 1 2.7 0v5.8m0-4.6a1.35 1.35 0 0 1 2.7 0v7.4c0 3.7-2.5 6.3-6 6.3-2.6 0-4.4-1.3-5.3-3.6l-1.5-4a1.4 1.4 0 0 1 2.4-1.4L9 13.3" />
  </S>
);

export const Truck = (p) => (
  <S {...p}>
    <path d="M3 7.5h10v9H3zM13 11h4l3 3v2.5h-7z" />
    <circle cx="7" cy="18" r="1.6" />
    <circle cx="17" cy="18" r="1.6" />
  </S>
);

export const Shield = (p) => (
  <S {...p}>
    <path d="M12 3.6 19 6v6c0 4-3 7-7 8.4C8 19 5 16 5 12V6l7-2.4Z" />
  </S>
);

export const Recycle = (p) => (
  <S {...p}>
    <path d="m12 4.6 2.6 4.4M9.4 9 6.6 13.6M17.4 13.6h-5" />
    <path d="M6.6 13.6 4.9 16.5A1.4 1.4 0 0 0 6.1 18.7h3.4M17.4 13.6l1.7 2.9a1.4 1.4 0 0 1-1.2 2.2h-3.4" />
  </S>
);
