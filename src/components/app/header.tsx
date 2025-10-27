'use client';

const Logo = () => (
  <svg
    width="100"
    height="40"
    viewBox="0 0 200 80"
    className="text-foreground"
    fill="currentColor"
  >
    <text
      x="10"
      y="35"
      fontFamily="serif"
      fontSize="30"
      fontWeight="bold"
      letterSpacing="5"
    >
      <tspan>E</tspan>
      <tspan dx="-5">N</tspan>
      <tspan dx="-5">V</tspan>
      <tspan dx="-5">U</tspan>
      <tspan dx="-5">R</tspan>
      <tspan dx="-5">O</tspan>
    </text>
    <text x="110" y="65" fontFamily="sans-serif" fontSize="12">
      DESIGN STUDIO
    </text>
    <text x="15" y="20" fontFamily="sans-serif" fontSize="10">
      estd 2016
    </text>
    <line
      x1="10"
      y1="45"
      x2="190"
      y2="45"
      stroke="currentColor"
      strokeWidth="1"
    />
  </svg>
);

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Logo />
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-success">
            Max (Golden Retriever)
          </p>
          <p className="text-xs text-muted-foreground">2 years old</p>
        </div>
      </div>
    </header>
  );
}
