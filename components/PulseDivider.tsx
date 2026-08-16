export default function PulseDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 400 24"
        preserveAspectRatio="none"
        className="w-full h-6"
      >
        <path
          d="M0,12 L140,12 L152,2 L162,22 L172,12 L184,12 L192,4 L200,20 L208,12 L400,12"
          fill="none"
          stroke="url(#pulseGradient)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="6 10"
          className="pulse-line-animate"
        />
        <defs>
          <linearGradient id="pulseGradient" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#935073" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#935073" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#f6dbc0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#f6dbc0" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
