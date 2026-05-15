'use client'

interface StatsCardProps {
  label: string
  value: number | string
  icon?: React.ReactNode
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'muted'
  trend?: number
}

const colorClasses = {
  primary: 'text-primary',
  success: 'text-green-400',
  warning: 'text-yellow-400',
  danger: 'text-destructive',
  muted: 'text-muted-foreground',
}

export default function StatsCard({ label, value, icon, color = 'primary', trend }: StatsCardProps) {
  return (
    <div className="p-6 rounded-lg border border-border bg-black/30 flex items-start justify-between">
      <div>
        <div className="text-sm text-muted-foreground mb-2">{label}</div>
        <div className={`text-3xl font-bold ${colorClasses[color]}`}>{value}</div>
        {trend !== undefined && (
          <div className={`text-xs mt-2 ${trend >= 0 ? 'text-green-400' : 'text-destructive'}`}>
            {trend >= 0 ? '+' : ''}{trend}% from last week
          </div>
        )}
      </div>
      {icon && <div className={`${colorClasses[color]} opacity-50`}>{icon}</div>}
    </div>
  )
}
