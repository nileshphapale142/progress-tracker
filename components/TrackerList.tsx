'use client'

import { Tracker, TEMPLATES } from '@/lib/types'
import { formatDate, getTrackerStats } from '@/lib/utils'
import { Plus, Trash2 } from 'lucide-react'

interface TrackerListProps {
  trackers: Tracker[]
  activeTrackerId: string | null
  onCreateTracker: (templateKey: keyof typeof TEMPLATES) => void
  onSelectTracker: (id: string) => void
  onDeleteTracker: (id: string) => void
}

export default function TrackerList({
  trackers,
  activeTrackerId,
  onCreateTracker,
  onSelectTracker,
  onDeleteTracker,
}: TrackerListProps) {
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-6">Create a New Tracker</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(TEMPLATES).map(([key, template]) => (
            <button
              key={key}
              onClick={() => onCreateTracker(key as keyof typeof TEMPLATES)}
              className="p-6 rounded-lg border border-border bg-black/30 hover:bg-black/50 transition-colors text-left hover:border-primary group"
            >
              <Plus className="w-5 h-5 text-muted-foreground group-hover:text-primary mb-2 transition-colors" />
              <h3 className="font-semibold text-lg">{template.name}</h3>
              <p className="text-sm text-muted-foreground mt-2">Start tracking with this template</p>
            </button>
          ))}
        </div>
      </div>

      {trackers.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Trackers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trackers.map((tracker) => {
              const stats = getTrackerStats(tracker.rows)
              const isActive = tracker.id === activeTrackerId

              return (
                <div
                  key={tracker.id}
                  onClick={() => onSelectTracker(tracker.id)}
                  className={`p-6 rounded-lg border transition-all cursor-pointer group ${
                    isActive
                      ? 'border-primary bg-primary/10'
                      : 'border-border bg-black/30 hover:bg-black/50 hover:border-primary/50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-lg">{tracker.name}</h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        onDeleteTracker(tracker.id)
                      }}
                      className="p-2 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-sm text-muted-foreground mb-4">
                    Created {formatDate(tracker.createdAt)}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-black/50 rounded p-3">
                      <div className="text-muted-foreground">Total</div>
                      <div className="text-xl font-semibold text-primary">{stats.totalProblems}</div>
                    </div>
                    <div className="bg-black/50 rounded p-3">
                      <div className="text-muted-foreground">Solved</div>
                      <div className="text-xl font-semibold text-green-400">{stats.solved}</div>
                    </div>
                    <div className="bg-black/50 rounded p-3">
                      <div className="text-muted-foreground">Review</div>
                      <div className="text-xl font-semibold text-yellow-400">{stats.reviewAgain}</div>
                    </div>
                    <div className="bg-black/50 rounded p-3">
                      <div className="text-muted-foreground">Not Started</div>
                      <div className="text-xl font-semibold text-gray-400">{stats.notStarted}</div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
