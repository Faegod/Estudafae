// Vista axonométrica de um encapsulamento, com chamadas de posição.
export default function Processor() {
  const seq = Array.from({ length: 20 }, (_, i) => i);
  return (
    <svg
      className="cpu"
      viewBox="0 0 480 310"
      aria-hidden="true"
      fill="none"
      strokeLinejoin="round"
    >
      <defs>
        <pattern id="grid" width="64" height="32" patternUnits="userSpaceOnUse">
          <path
            d="M0 16 32 0 64 16 32 32Z"
            stroke="#367ac9"
            strokeWidth=".65"
            opacity=".32"
          />
        </pattern>
        <linearGradient id="edge">
          <stop stopColor="#18418c" />
          <stop offset=".5" stopColor="#2666cd" />
          <stop offset=".501" stopColor="#184498" />
          <stop offset="1" stopColor="#0d2b66" />
        </linearGradient>
        <linearGradient id="die" x2="1" y2=".6">
          <stop stopColor="#489bff" />
          <stop offset="1" stopColor="#1249b3" />
        </linearGradient>
        <pattern
          id="diegrid"
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M0 0H14V14H0Z M3 3H11V11H3Z"
            stroke="#9ddaff"
            opacity=".7"
            strokeWidth=".65"
          />
        </pattern>
        <linearGradient id="fade">
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".26" stopColor="white" />
        </linearGradient>
        <mask id="mask">
          <rect width="480" height="310" fill="url(#fade)" />
        </mask>
      </defs>
      <g mask="url(#mask)">
        <path d="M0 0H480V310H0Z" fill="url(#grid)" />
        {[0, 1].map((k) => (
          <g key={k} transform={k ? "translate(500 0) scale(-1 1)" : ""}>
            {seq.slice(0, 7).map((i) => (
              <g key={i} stroke="#468de4" strokeWidth="1" opacity=".8">
                <path
                  d={`M180 ${141 + i * 9} l-55 27.5 h-${i * 10 + 24} l-90 45`}
                />
                <path
                  d={`M206 ${130 - i * 9} l-72 -36 h-${i * 9 + 18} l-70 -35`}
                />
                <circle
                  cx={101 - i * 10}
                  cy={168.5 + i * 9}
                  r="2.5"
                  fill="#7dbdff"
                />
              </g>
            ))}
          </g>
        ))}
      </g>
      <g transform="translate(250 0)" stroke="#7dc1ff">
        {[-124, 124].map((x) => (
          <path key={x} d={`M${x} 87v139`} strokeDasharray="3 5" />
        ))}
        {seq.map((i) => (
          <g key={i} stroke="#82caff" strokeWidth="3">
            {[-1, 1].map((s) => (
              <path key={s} d={`M${s * (i * 6 + 4)} ${264 - i * 3}v14`} />
            ))}
          </g>
        ))}
        {[202, 190, 137, 85].map((y, j) => {
          const r = [128, 128, 97, 82][j],
            t = j === 3 ? 15 : 8;
          return (
            <g key={y} transform={`translate(0 ${y})`} strokeWidth="1.25">
              <path
                d={`M-${r} 0v${t}l${r} ${r / 2} ${r} -${r / 2}v-${t}`}
                fill="url(#edge)"
              />
              <path
                d={`M0 -${r / 2}L${r} 0 0 ${r / 2} -${r} 0Z`}
                fill={j === 3 ? "url(#die)" : "#103975"}
              />
              <g transform="matrix(1 .5 -1 .5 0 0)">
                <rect
                  x={-r * 0.44}
                  y={-r * 0.44}
                  width={r * 0.88}
                  height={r * 0.88}
                  rx="3"
                  fill={j === 3 ? "#114895" : "url(#diegrid)"}
                />
                {j === 3 ? (
                  <text
                    textAnchor="middle"
                    y="7"
                    stroke="none"
                    fill="white"
                    fontFamily="var(--mono)"
                    fontSize="23"
                    fontWeight="bold"
                  >
                    CPU
                  </text>
                ) : (
                  seq.map((i) => (
                    <g key={i} stroke="#65b5ff">
                      <path
                        d={`M${i * 4 - 40} ${r / 2}v-18l7 -7M${r / 2} ${i * 4 - 40}h-18l-7 -7`}
                      />
                    </g>
                  ))
                )}
              </g>
            </g>
          );
        })}
        <g stroke="#9cd4ff">
          <path d="M65 74l45 -24h58M95 148l37 -21h68M109 201l58 29h43M-90 172h-46l-38 -20h-36" />
          {[
            [65, 74],
            [95, 148],
            [109, 201],
            [-90, 172],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3.5" fill="#fff" />
          ))}
        </g>
      </g>
    </svg>
  );
}
