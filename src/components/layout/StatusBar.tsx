interface StatusBarProps {
  narrativeCount: number;
  companyCount: number;
}

export function StatusBar({ narrativeCount, companyCount }: StatusBarProps) {
  return (
    <footer className="statusbar">
      <span><b>MN / 01</b> Narrative intelligence surface</span>
      <span className="statusbar-center">Mock dataset · relationships are directional, not recommendations</span>
      <span>{narrativeCount} narratives <i aria-hidden="true">·</i> {companyCount} companies <i aria-hidden="true">·</i> 16:42 KST</span>
    </footer>
  );
}

