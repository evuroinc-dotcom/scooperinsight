'use client';

const Logo = () => (
  <svg
    width="120"
    height="40"
    viewBox="0 0 250 80"
    className="text-foreground"
    fill="currentColor"
  >
    <text
      x="10"
      y="55"
      fontFamily="serif"
      fontSize="35"
      fontWeight="bold"
      letterSpacing="1"
    >
      <tspan>E</tspan>
      <tspan>V</tspan>
      <tspan>U</tspan>
      <tspan>R</tspan>
      <tspan>O</tspan>
      <tspan>D</tspan>
      <tspan>O</tspan>
      <tspan>G</tspan>
    </text>
    <line
      x1="10"
      y1="65"
      x2="240"
      y2="65"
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
