export default function AIInsights({ metrics }) {
  const items = [
    {
      icon: '✅',
      label: 'Tokens Optimized',
      value: `${metrics.originalTokens.toLocaleString()} → ${metrics.optimizedTokens.toLocaleString()}`,
      sub: `${metrics.reduction}% reduction`,
      color: 'text-success',
    },
    {
      icon: '💰',
      label: 'Estimated Cost',
      value: `$${metrics.cost}`,
      sub: 'Groq llama-3.3-70b-versatile',
      color: 'text-warning',
    },
    {
      icon: '⚡',
      label: 'Efficiency Score',
      value: `${metrics.efficiencyScore}/100`,
      sub: 'Token optimization',
      color: 'text-electric-blue',
    },
    {
      icon: '🚀',
      label: 'Generation Time',
      value: `${metrics.generationTime}s`,
      sub: 'End-to-end latency',
      color: 'text-electric-purple',
    },
  ]

  return (
    <div className="w-full mt-8 animate-fadeInUp">
      <div className="bg-dark-card rounded-2xl border border-dark-border p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <span className="text-2xl">🧠</span>
          <div>
            <h3 className="text-lg font-bold text-text-primary">AI Insights — Token Optimization</h3>
            <p className="text-sm text-text-muted">How FlowAI optimized your request</p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-dark-bg rounded-xl p-4 border border-dark-border hover:border-text-muted/30 transition-colors duration-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm text-text-muted font-medium">{item.label}</span>
              </div>
              <p className={`text-xl font-bold ${item.color} mb-1`}>{item.value}</p>
              <p className="text-xs text-text-muted">{item.sub}</p>
            </div>
          ))}
        </div>

        {/* Efficiency Bar */}
        <div className="mt-6 pt-6 border-t border-dark-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-text-secondary font-medium">Overall Optimization</span>
            <span className="text-sm font-bold text-electric-blue">{metrics.reduction}%</span>
          </div>
          <div className="w-full h-2 bg-dark-bg rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-electric-blue to-electric-purple transition-all duration-1000 ease-out"
              style={{ width: `${metrics.reduction}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
