const paths = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  plus: 'M12 6v12M6 12h12',
  menu: 'M5 8h14M5 16h14',
  whatsapp: 'M4 20l1.3-4A8 8 0 1 1 8.4 19z',
  telegram: 'M4 12L20 4l-5 16-3.5-6.5z',
  messenger:
    'M12 4c-5 0-8 3.3-8 7.2 0 2.3 1 4.2 2.7 5.5V20l3-1.7c.7.2 1.5.3 2.3.3 5 0 8-3.3 8-7.4S17 4 12 4zM8 13l3-3 2.5 2L16 10',
  transfer: 'M4 8h14l-4-4M20 16H6l4 4',
  categories: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  offline: 'M4 12a11 11 0 0 1 16 0M7.5 15.5a6 6 0 0 1 9 0M12 19v.1M4 4l16 16',
  export: 'M12 4v11M7 10l5 5 5-5M4 20h16',
  report: 'M6 3h8l4 4v14H6zM9 17v-3M12 17v-6M15 17v-4',
  message: 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5',
  edit: 'M4 20l1-4L16 5l3 3L8 19z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  shield: 'M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z',
  trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13'
};

export default function Icon({ name, size = 20 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
