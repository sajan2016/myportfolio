function WavePath({ d }: { d: string }) {
  return (
    <>
      <path d={d} />
      <path d={d} transform="translate(1440 0)" />
    </>
  );
}

export function HeroWaves() {
  return (
    <div className="hero-waves" aria-hidden="true">
      <svg
        className="hero-waves__layer hero-waves__layer--back"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <WavePath d="M0 92 C 180 42, 320 148, 520 96 C 740 38, 900 150, 1120 88 C 1260 50, 1360 78, 1440 70 L 1440 180 L 0 180 Z" />
      </svg>
      <svg
        className="hero-waves__layer hero-waves__layer--mid"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <WavePath d="M0 108 C 220 62, 360 150, 560 104 C 780 52, 940 148, 1160 98 C 1300 68, 1380 92, 1440 84 L 1440 180 L 0 180 Z" />
      </svg>
      <svg
        className="hero-waves__layer hero-waves__layer--front"
        viewBox="0 0 2880 180"
        preserveAspectRatio="none"
      >
        <WavePath d="M0 124 C 200 86, 380 156, 590 118 C 820 74, 980 158, 1200 116 C 1320 92, 1390 112, 1440 108 L 1440 180 L 0 180 Z" />
      </svg>
    </div>
  );
}
