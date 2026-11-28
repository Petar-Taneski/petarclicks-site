import Link from "next/link";

function SituationVisual({ kind }: { kind: "repeat" | "learn" | "fit" }) {
  return (
    <svg
      className="situation-visual"
      viewBox="0 0 360 190"
      fill="none"
      aria-hidden="true"
    >
      {kind === "repeat" ? (
        <>
          <rect x="32" y="42" width="112" height="108" rx="9" />
          <rect x="216" y="42" width="112" height="108" rx="9" />
          <path d="M32 67h112M216 67h112M49 87h62M49 105h76M49 123h48M233 87h62M233 105h76M233 123h48" />
          <path
            className="situation-route"
            d="M153 81h53m-8-7 8 7-8 7M207 115h-53m8-7-8 7 8 7"
          />
          <circle className="situation-accent" cx="49" cy="55" r="4" />
          <circle className="situation-accent" cx="233" cy="55" r="4" />
        </>
      ) : kind === "learn" ? (
        <>
          {[
            ["copilot", 28, 26, 58],
            ["claude", 150, 8, 54],
            ["openai", 268, 30, 50],
            ["microsoft-365", 72, 112, 50],
            ["google-drive", 218, 118, 52],
          ].map(([logo, x, y, size]) => (
            <image
              key={logo}
              href={`/logos/${logo}.svg`}
              x={x}
              y={y}
              width={size}
              height={size}
            />
          ))}
          {([
            [118, 44, 24],
            [236, 26, 20],
            [178, 108, 30],
            [312, 128, 20],
            [26, 140, 18],
          ] as const).map(([x, y, size]) => (
            <g
              key={`${x}-${y}`}
              className="situation-question"
              transform={`translate(${x} ${y}) scale(${size / 24})`}
            >
              <path d="M2-15c0-6 11-6 11 0 0 4-6 4-6 8" />
              <circle cx="7" cy="-2" r="1.2" />
            </g>
          ))}
        </>
      ) : (
        <>
          <rect x="36" y="30" width="288" height="127" rx="9" />
          <path d="M36 55h288M101 55v102M51 72h33M51 86h24M51 100h30" />
          <rect x="116" y="72" width="59" height="31" rx="5" />
          <rect x="187" y="72" width="118" height="31" rx="5" />
          <path d="M118 120h105M118 133h75" />
          <path
            className="situation-route"
            strokeDasharray="4 5"
            d="M250 112h55v31h-55z"
          />
          <rect
            className="situation-piece"
            x="261"
            y="125"
            width="55"
            height="31"
            rx="5"
          />
          <path className="situation-piece" d="M276 140h25m-12-7v14" />
        </>
      )}
    </svg>
  );
}

const situations = [
  {
    kind: "learn",
    href: "/training/",
    title:
      "“We pay for Copilot and Claude. My team still doesn’t know how to use them for their actual work.”",
  },
  {
    kind: "repeat",
    href: "/training/#automation",
    title:
      "“Every Monday I open five spreadsheets on SharePoint, copy the numbers into one report and email it out.”",
  },
  {
    kind: "fit",
    href: "/engineering/",
    title:
      "“Customers in one spreadsheet. Jobs in another. I have to ask three people just to find out where things stand.”",
  },
] as const;

export function WorkSituations() {
  return (
    <div className="situations">
      {situations.map((item) => (
        <Link
          prefetch={false}
          href={item.href}
          key={item.kind}
          className="situation"
          aria-labelledby={`situation-${item.kind}`}
        >
          <div className="situation-copy">
            <h3 id={`situation-${item.kind}`}>{item.title}</h3>
          </div>
          <SituationVisual kind={item.kind} />
        </Link>
      ))}
    </div>
  );
}
