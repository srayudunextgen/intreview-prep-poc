const paths = {
  home: "M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z",
  aptitude: "M5 19V9m7 10V5m7 14v-7",
  technical: "M8 8 4 12l4 4m8-8 4 4-4 4M13 6l-2 12",
  hr: "M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12zm-7 8a7 7 0 0 1 14 0",
  coding: "M8 8 4 12l4 4m8-8 4 4-4 4",
  voice: "M12 4a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3zm-6 8a6 6 0 0 0 12 0M12 18v3",
  resume: "M7 4h7l4 4v12H7zM14 4v4h4M9 12h6M9 16h6",
  skill: "M5 16c2-6 4-8 7-8s5 2 7 8M8 16h8",
  soft: "M8 10a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zM4 19a4 4 0 0 1 8 0m0 0a4 4 0 0 1 8 0",
  guides: "M5 5h6v14H5zm8 0h6v14h-6z",
  bookmark: "M7 4h10v16l-5-3-5 3z",
  assigned: "M8 6h11M8 12h11M8 18h11M5 6h.01M5 12h.01M5 18h.01",
  create: "M12 5v14M5 12h14",
  manage: "M5 7h14M5 12h14M5 17h9",
  assign: "M5 12h10m0 0-3-3m3 3-3 3M19 6v12",
  announce: "M5 10v4h3l5 4V6L8 10H5zm11 1a3 3 0 0 1 0 4",
  engagement: "M5 19V9m5 10V5m5 14v-6m5 6V8",
  resources: "M6 5h9l3 3v11H6z",
  logout: "M10 6H6v12h4m3-6h7m0 0-3-3m3 3-3 3",
  student: "M12 12a3.5 3.5 0 1 0-3.5-3.5A3.5 3.5 0 0 0 12 12zm-7 8a7 7 0 0 1 14 0",
  teacher: "M4 19V8l8-4 8 4v11M8 19v-6h8v6",
};

export default function Icon({ name, size = 18 }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      className="icon"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
