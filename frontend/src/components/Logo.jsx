export default function Logo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        width="76"
        height="76"
        viewBox="0 0 76 76"
        aria-hidden="true"
        style={{
          filter: "drop-shadow(0 10px 24px rgba(236,56,130,.35))"
        }}
      >
        <defs>
          <linearGradient id="g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#FFB62E" />
            <stop offset=".38" stopColor="#FF4F6D" />
            <stop offset=".68" stopColor="#D12FA8" />
            <stop offset="1" stopColor="#5B5CF0" />
          </linearGradient>
        </defs>
        <rect width="76" height="76" rx="23" fill="url(#g)" />
        <path
          d="M27 22l4-6h14l4 6h5a8 8 0 018 8v21a8 8 0 01-8 8H22a8 8 0 01-8-8V30a8 8 0 018-8z"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <circle
          cx="38"
          cy="40"
          r="11"
          fill="none"
          stroke="#fff"
          strokeWidth="4"
        />
        <path
          d="M33 41q5 6 10 0"
          fill="none"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="53" cy="31" r="2.8" fill="#fff" />
      </svg>
      <div className="text-3xl font-extrabold tracking-tight">FunGram</div>
    </div>
  );
}
