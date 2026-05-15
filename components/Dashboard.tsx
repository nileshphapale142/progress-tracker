'use client'

import { Tracker, Row } from '@/lib/types'
import { getTrackerStats } from '@/lib/utils'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts'
import ContributionHeatmap from './ContributionHeatmap'
import StatsCard from './StatsCard'

interface DashboardProps {
  tracker: Tracker
}

export default function Dashboard({ tracker }: DashboardProps) {
  const stats = getTrackerStats(tracker.rows)

  // Prepare data for pie chart
  const pieData = [
    { name: 'Solved', value: stats.solved },
    { name: 'Review Again', value: stats.reviewAgain },
    { name: 'Not Started', value: stats.notStarted },
  ]

  // Prepare data for status distribution
  const statusDistribution = {
    solved: stats.solved,
    reviewAgain: stats.reviewAgain,
    notStarted: stats.notStarted,
  }

  // Get difficulty distribution if applicable
  const difficultyMap: Record<string, number> = {}
  tracker.rows.forEach((row) => {
    const difficulty = row.data.difficulty
    if (difficulty) {
      difficultyMap[String(difficulty)] = (difficultyMap[String(difficulty)] || 0) + 1
    }
  })

  const difficultyData = Object.entries(difficultyMap).map(([name, value]) => ({ name, value }))

  // Calculate completion percentage
  const completionPercentage =
    stats.totalProblems > 0 ? Math.round((stats.solved / stats.totalProblems) * 100) : 0

  const COLORS = {
    solved: '#22c55e',
    reviewAgain: '#eab308',
    notStarted: '#6b7280',
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-8">Dashboard - {tracker.name}</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="p-6 rounded-lg border border-border bg-black/30">
          <div className="text-sm text-muted-foreground mb-2">Total Problems</div>
          <div className="text-4xl font-bold">{stats.totalProblems}</div>
        </div>
        <div className="p-6 rounded-lg border border-border bg-black/30">
          <div className="text-sm text-muted-foreground mb-2">Solved</div>
          <div className="text-4xl font-bold text-green-400">{stats.solved}</div>
        </div>
        <div className="p-6 rounded-lg border border-border bg-black/30">
          <div className="text-sm text-muted-foreground mb-2">Review Again</div>
          <div className="text-4xl font-bold text-yellow-400">{stats.reviewAgain}</div>
        </div>
        <div className="p-6 rounded-lg border border-border bg-black/30">
          <div className="text-sm text-muted-foreground mb-2">Completion</div>
          <div className="text-4xl font-bold text-primary">{completionPercentage}%</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Status Distribution Pie Chart */}
        {stats.totalProblems > 0 && (
          <div className="p-6 rounded-lg border border-border bg-black/30">
            <h3 className="text-lg font-semibold mb-4">Status Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  <Cell fill={COLORS.solved} />
                  <Cell fill={COLORS.reviewAgain} />
                  <Cell fill={COLORS.notStarted} />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Difficulty Distribution */}
        {difficultyData.length > 0 && (
          <div className="p-6 rounded-lg border border-border bg-black/30">
            <h3 className="text-lg font-semibold mb-4">Difficulty Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={difficultyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                <XAxis dataKey="name" stroke="#999" />
                <YAxis stroke="#999" />
                <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333' }} />
                <Bar dataKey="value" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Progress Summary */}
      {stats.totalProblems > 0 && (
        <div className="mt-8 p-6 rounded-lg border border-border bg-black/30">
          <h3 className="text-lg font-semibold mb-4">Progress Summary</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-muted-foreground">Overall Progress</span>
                <span className="text-sm font-semibold">{completionPercentage}%</span>
              </div>
              <div className="w-full bg-black/50 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all"
                  style={{ width: `${completionPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4">
              <div>
                <div className="text-xs text-muted-foreground">Solved Rate</div>
                <div className="text-2xl font-semibold text-green-400">
                  {stats.totalProblems > 0 ? Math.round((stats.solved / stats.totalProblems) * 100) : 0}%
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Need Review</div>
                <div className="text-2xl font-semibold text-yellow-400">
                  {stats.totalProblems > 0 ? Math.round((stats.reviewAgain / stats.totalProblems) * 100) : 0}%
                </div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Not Started</div>
                <div className="text-2xl font-semibold text-gray-400">
                  {stats.totalProblems > 0 ? Math.round((stats.notStarted / stats.totalProblems) * 100) : 0}%
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {stats.totalProblems === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p>No data available yet. Add some problems to your tracker to see analytics!</p>
        </div>
      )}

      {/* Contribution Heatmap */}
      <div className="mt-8">
        <ContributionHeatmap tracker={tracker} />
      </div>

      {/* Additional Stats */}
      {stats.totalProblems > 0 && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-6 rounded-lg border border-border bg-black/30">
            <div className="text-sm text-muted-foreground mb-2">Avg Problems per Status</div>
            <div className="text-2xl font-semibold">
              {(stats.totalProblems / 3).toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground mt-2">Per status category</p>
          </div>
          <div className="p-6 rounded-lg border border-border bg-black/30">
            <div className="text-sm text-muted-foreground mb-2">Need Review Rate</div>
            <div className="text-2xl font-semibold text-yellow-400">
              {stats.totalProblems > 0 ? ((stats.reviewAgain / stats.totalProblems) * 100).toFixed(1) : 0}%
            </div>
            <p className="text-xs text-muted-foreground mt-2">Of all problems</p>
          </div>
          <div className="p-6 rounded-lg border border-border bg-black/30">
            <div className="text-sm text-muted-foreground mb-2">Success Rate</div>
            <div className="text-2xl font-semibold text-green-400">
              {stats.totalProblems > 0 ? ((stats.solved / stats.totalProblems) * 100).toFixed(1) : 0}%
            </div>
            <p className="text-xs text-muted-foreground mt-2">Successfully solved</p>
          </div>
        </div>
      )}
    </div>
  )
}
