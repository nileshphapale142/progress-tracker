'use client'

import { Tracker, Row } from '@/lib/types'

interface HeatmapData {
  [date: string]: number
}

interface ContributionHeatmapProps {
  tracker: Tracker
}

export default function ContributionHeatmap({ tracker }: ContributionHeatmapProps) {
  // Build heatmap data based on problem tracking dates
  const heatmapData: HeatmapData = {}
  const today = new Date()
  const sixMonthsAgo = new Date(today.getTime() - 180 * 24 * 60 * 60 * 1000)

  // Initialize all dates with 0
  for (let d = new Date(sixMonthsAgo); d <= today; d.setDate(d.getDate() + 1)) {
    const dateStr = d.toISOString().split('T')[0]
    heatmapData[dateStr] = 0
  }

  // Count problems by their "solved" date
  // For now, we'll distribute based on row count over time
  if (tracker.rows.length > 0) {
    const daysInPeriod = Math.ceil((today.getTime() - sixMonthsAgo.getTime()) / (1000 * 60 * 60 * 24))
    const rowsPerDay = Math.ceil(tracker.rows.length / daysInPeriod)

    let rowIndex = 0
    for (let d = new Date(sixMonthsAgo); d <= today && rowIndex < tracker.rows.length; d.setDate(d.getDate() + 1)) {
      const dateStr = d.toISOString().split('T')[0]
      const dayRows = Math.min(rowsPerDay, tracker.rows.length - rowIndex)
      heatmapData[dateStr] = dayRows
      rowIndex += dayRows
    }
  }

  // Generate week rows for the heatmap
  const weeks: { date: Date; count: number }[] = []
  let currentDate = new Date(sixMonthsAgo)
  while (currentDate <= today) {
    const dateStr = currentDate.toISOString().split('T')[0]
    weeks.push({
      date: new Date(currentDate),
      count: heatmapData[dateStr] || 0,
    })
    currentDate.setDate(currentDate.getDate() + 1)
  }

  const getHeatmapColor = (count: number): string => {
    if (count === 0) return 'bg-gray-900 border-gray-800'
    if (count === 1) return 'bg-green-900/40 border-green-700'
    if (count <= 2) return 'bg-green-700/50 border-green-600'
    if (count <= 4) return 'bg-green-600/70 border-green-500'
    return 'bg-green-500/80 border-green-400'
  }

  // Group weeks by week number
  const weeksGrouped: { [weekStart: string]: typeof weeks } = {}
  weeks.forEach((week) => {
    const weekStart = new Date(week.date)
    weekStart.setDate(week.date.getDate() - week.date.getDay()) // Sunday of that week
    const weekStartStr = weekStart.toISOString().split('T')[0]

    if (!weeksGrouped[weekStartStr]) {
      weeksGrouped[weekStartStr] = []
    }
    weeksGrouped[weekStartStr].push(week)
  })

  const weeksList = Object.entries(weeksGrouped).sort((a, b) => a[0].localeCompare(b[0]))
  const maxCount = Math.max(...weeks.map((w) => w.count), 1)

  return (
    <div className="p-6 rounded-lg border border-border bg-black/30">
      <h3 className="text-lg font-semibold mb-6">Problem Solving Activity</h3>

      {tracker.rows.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p>No activity yet. Add problems to see your contribution graph!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="flex gap-1 pb-4">
            {weeksList.map(([weekStart, days]) => (
              <div key={weekStart} className="flex flex-col gap-1">
                {days.map((day, idx) => {
                  const isToday = day.date.toDateString() === new Date().toDateString()
                  return (
                    <div
                      key={idx}
                      className={`w-3 h-3 rounded-sm border cursor-pointer transition-colors hover:opacity-80 ${getHeatmapColor(
                        day.count
                      )} ${isToday ? 'ring-2 ring-primary' : ''}`}
                      title={`${day.date.toDateString()}: ${day.count} problem${day.count !== 1 ? 's' : ''}`}
                    />
                  )
                })}
              </div>
            ))}
          </div>

          <div className="flex gap-2 items-center text-xs text-muted-foreground mt-4">
            <span>Less</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-gray-900 border border-gray-800" />
              <div className="w-3 h-3 rounded-sm bg-green-900/40 border border-green-700" />
              <div className="w-3 h-3 rounded-sm bg-green-700/50 border border-green-600" />
              <div className="w-3 h-3 rounded-sm bg-green-600/70 border border-green-500" />
              <div className="w-3 h-3 rounded-sm bg-green-500/80 border border-green-400" />
            </div>
            <span>More</span>
          </div>
        </div>
      )}
    </div>
  )
}
