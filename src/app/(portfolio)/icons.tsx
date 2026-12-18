const paths = {
  upRight: "M5 19 19 5M5.5 5H19v13.5",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
  down: "M12 3v18m-7-7 7 7 7-7",
  up: "M12 21V3m-7 7 7-7 7 7",
  menu: "M2 8h20M2 16h20",
  close: "M5 5l14 14M5 19 19 5",
  plus: "M4 12h16M12 4v16",
  play: "M6 4v16l13-8z",
  copy: "M9 9h12v12H9zM15 5V3H3v12h2",
  check: "m4 12 5 5L20 6",
};

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
