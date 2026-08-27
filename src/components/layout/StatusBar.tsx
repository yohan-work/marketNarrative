interface StatusBarProps {
  narrativeCount: number;
  companyCount: number;
  timeframe: string;
}

export function StatusBar({ narrativeCount, companyCount, timeframe }: StatusBarProps) {
  return (
    <footer className="statusbar">
      <span><b>PULSE / 01</b> Live research surface</span>
      <span className="statusbar-center">Mock dataset · relationships are directional, not recommendations</span>
      <span>{timeframe} snapshot <i aria-hidden="true">·</i> {narrativeCount} narratives <i aria-hidden="true">·</i> {companyCount} companies</span>
    </footer>
  );
}
