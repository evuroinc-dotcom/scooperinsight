import { Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-success rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">ScooperleashUSA</h1>
            <p className="text-xs text-muted-foreground">Smart Pet Health Detection</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold text-success">Max (Golden Retriever)</p>
          <p className="text-xs text-muted-foreground">2 years old</p>
        </div>
      </div>
    </header>
  );
}
