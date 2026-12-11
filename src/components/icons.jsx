// ANANTA · Icon system — hand-tuned 24×24 stroke icons
const P = {
  sanctuary: (
    <>
      <path d="M12 3c2.2 3 3.3 5.6 3.3 8a3.3 3.3 0 1 1-6.6 0c0-2.4 1.1-5 3.3-8z" />
      <path d="M12 21c-3.5-1.6-6-4.3-7.4-7.6M12 21c3.5-1.6 6-4.3 7.4-7.6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.4" />
      <path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <path d="M16 5.4a3.4 3.4 0 0 1 0 5.2M17.6 14.9c1.9.7 3.2 2.3 3.6 4.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8.5 3v4M15.5 3v4" />
    </>
  ),
  sprout: (
    <>
      <path d="M12 21v-7" />
      <path d="M12 14c0-3.3-2.4-6-6.5-6.5C5.8 11.7 8.2 14 12 14z" />
      <path d="M12 14c0-3.8 2.8-6.8 7-7-.3 4-3 7-7 7z" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M15.2 8.8l-1.7 4.7-4.7 1.7 1.7-4.7 4.7-1.7z" />
    </>
  ),
  bell: (
    <>
      <path d="M6.5 10a5.5 5.5 0 0 1 11 0c0 4 1.5 5.5 1.5 5.5H5S6.5 14 6.5 10z" />
      <path d="M10.2 19a2 2 0 0 0 3.6 0" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M21 20H3" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v14H6.5A2.5 2.5 0 0 0 4 19.5v-14z" />
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H19v4H6.5A2.5 2.5 0 0 1 4 19.5z" />
    </>
  ),
  nodes: (
    <>
      <rect x="3" y="3.5" width="7" height="6" rx="2" />
      <rect x="14" y="14.5" width="7" height="6" rx="2" />
      <path d="M10 6.5h5.5a2 2 0 0 1 2 2v6M6.5 9.5v5a2 2 0 0 0 2 2H14" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8 5-14 14-14 0 9-5 14-14 14z" />
      <path d="M5 19c3-4.5 6.5-7.5 11-10" />
    </>
  ),
  spark: (
    <>
      <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9L12 3.5z" />
      <path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" opacity=".7" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5 10-11" />,
  x: <path d="M6 6l12 12M18 6L6 18" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevR: <path d="M9 5l7 7-7 7" />,
  chevL: <path d="M15 5l-7 7 7 7" />,
  message: <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 3.5V17H6.5A2.5 2.5 0 0 1 4 14.5v-8z" />,
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  phone: <path d="M6 3.5h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5v3c0 1-.8 2-2 2A15.5 15.5 0 0 1 4 5.5c0-1.2 1-2 2-2z" />,
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </>
  ),
  play: <path d="M8 5.5v13l11-6.5L8 5.5z" />,
  userPlus: (
    <>
      <circle cx="10" cy="8" r="3.5" />
      <path d="M3.5 20c.7-3.4 3.2-5.2 6.5-5.2 1.3 0 2.5.3 3.5.9" />
      <path d="M17.5 13.5v6M14.5 16.5h6" />
    </>
  ),
  note: (
    <>
      <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3h11A1.5 1.5 0 0 1 19 4.5v11L14 20H6.5A1.5 1.5 0 0 1 5 18.5v-14z" />
      <path d="M19 14.5h-3.5a1.5 1.5 0 0 0-1.5 1.5V20M9 8h6M9 11.5h6" />
    </>
  ),
  flag: (
    <>
      <path d="M6 21V4" />
      <path d="M6 4.5h11.5l-2.5 4 2.5 4H6" />
    </>
  ),
  moon: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2L19 19M19 5l-1.8 1.8M6.8 17.2L5 19" />
    </>
  ),
  heart: <path d="M12 20s-7.5-4.7-9.3-9.3C1.3 7 3.7 4 7 4c2 0 3.9 1.2 5 3 1.1-1.8 3-3 5-3 3.3 0 5.7 3 4.3 6.7C19.5 15.3 12 20 12 20z" />,
  filter: <path d="M4 6h16M7 12h10M10 18h4" />,
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 4v5h-5" />
    </>
  ),
  send: <path d="M4 12L20 4l-4 16-4.5-6.5L4 12z" />,
  home: (
    <>
      <path d="M4 11l8-7 8 7" />
      <path d="M6 9.5V20h12V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  more: (
    <>
      <circle cx="5" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </>
  ),
  wind: (
    <>
      <path d="M4 8.5h11a2.75 2.75 0 1 0-2.6-3.6M4 15.5h13.5a2.75 2.75 0 1 1-2.6 3.6" />
    </>
  ),
  camera: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="3" />
      <circle cx="12" cy="13.5" r="3.4" />
      <path d="M8.5 7l1.4-2.5h4.2L15.5 7" />
    </>
  ),
  zap: <path d="M13 2.5L5.5 13.5H11L10 21.5l7.5-11H12L13 2.5z" />,
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </>
  )
}

export default function Icon({ name, size, strokeWidth = 1.7, ...rest }) {
  const d = P[name]
  if (!d) return null
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size || 24}
      height={size || 24}
      aria-hidden="true"
      {...rest}
    >
      {d}
    </svg>
  )
}
