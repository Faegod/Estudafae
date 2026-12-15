// Dois segmentos ligados por um roteador. Destaque do caminho entre terminais.
export default function Topology() {
  return (
    <svg
      className="cpu"
      viewBox="0 0 480 310"
      fill="none"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id="netgrid"
          width="64"
          height="32"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 16 32 0 64 16 32 32Z"
            stroke="#367ac9"
            strokeWidth=".65"
            opacity=".32"
          />
        </pattern>
        <linearGradient id="surface" x2="1" y2="1">
          <stop stopColor="#3897ff" />
          <stop offset="1" stopColor="#123e95" />
        </linearGradient>
        <g id="switchNode" stroke="#669cf2" strokeWidth="1.4">
          <path d="M-48 0 0 24 48 0V15L0 39 -48 15Z" fill="#103574" />
          <path d="M0 -24 48 0 0 24 -48 0Z" fill="url(#surface)" />
          <path
            d="M-38 11 -8 26M8 26 38 11"
            stroke="#83fff0"
            strokeWidth="4"
            strokeDasharray="4 4"
          />
          <path
            d="M-18 2 6 -10 4 -4M18 -2 -6 10 -4 4"
            stroke="#fff"
            strokeWidth="2.5"
          />
        </g>
        <g id="terminal" stroke="#9dcbff" strokeWidth="1.5">
          <path d="M-21 14 5 27 24 18 -2 5Z" fill="#1e58ad" />
          <path d="M-21 14V-17L5 -4V27Z" fill="#0c316e" />
          <path d="M-16 11V-9L0 -1V19Z" fill="url(#surface)" />
        </g>
      </defs>
      <path d="M0 0H480V310H0Z" fill="url(#netgrid)" />
      <path
        d="M83 86 173 131 76 180M404 118 330 155 418 199"
        stroke="#5396eb"
        strokeWidth="2"
      />
      <path
        d="M76 180 173 131 249 93 350 144 330 155 418 199"
        stroke="#63eee0"
        strokeWidth="3"
      />
      <use href="#terminal" x="83" y="69" />
      <use href="#terminal" x="76" y="165" />
      <use href="#terminal" x="404" y="100" />
      <use href="#terminal" x="418" y="182" />
      <use href="#switchNode" x="162" y="113" />
      <use href="#switchNode" x="339" y="137" />
      <g stroke="#8ad9ff" strokeWidth="1.5">
        <path d="M204 69V92A45 22 0 0 0 294 92V69" fill="#14449a" />
        <ellipse cx="249" cy="69" rx="45" ry="22" fill="url(#surface)" />
        <path
          d="M225 57 242 65M256 73 273 81M273 57 256 65M242 73 225 81M225 64V57L238 56M260 82 273 81V74M257 59 256 65 268 66M230 72 242 73 241 79"
          stroke="white"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}
