'use client'

import { useState, useEffect } from 'react'
import { useLocalStorage } from '@/lib/hooks/useLocalStorage'
import { Tracker, TEMPLATES } from '@/lib/types'
import { createTrackerFromTemplate, generateId } from '@/lib/utils'
import TrackerView from '@/components/TrackerView'
import TrackerList from '@/components/TrackerList'
import Dashboard from '@/components/Dashboard'

export default function Home() {
  const [trackers, setTrackers] = useLocalStorage<Tracker[]>('trackers', [])
  const [activeTrackerId, setActiveTrackerId] = useLocalStorage<string | null>('activeTrackerId', null)
  const [view, setView] = useLocalStorage<'list' | 'tracker' | 'dashboard'>('view', 'list')
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const activeTracker = trackers.find(t => t.id === activeTrackerId) || null

  const handleCreateTracker = (templateKey: keyof typeof TEMPLATES) => {
    const newTracker = createTrackerFromTemplate(templateKey)
    setTrackers([...trackers, newTracker])
    setActiveTrackerId(newTracker.id)
    setView('tracker')
  }

  const handleDeleteTracker = (trackerId: string) => {
    const filtered = trackers.filter(t => t.id !== trackerId)
    setTrackers(filtered)
    if (activeTrackerId === trackerId) {
      setActiveTrackerId(filtered.length > 0 ? filtered[0].id : null)
    }
  }

  const handleUpdateTracker = (updated: Tracker) => {
    setTrackers(trackers.map(t => (t.id === updated.id ? updated : t)))
  }

  if (!isLoaded) return null

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">Interview Preparation Tracker</h1>
          <p className="text-muted-foreground mt-1">Track your progress across different problem sets and topics</p>
        </div>
      </header>

      <nav className="border-b border-border bg-black/30">
        <div className="max-w-7xl mx-auto px-4 flex gap-4">
          <button
            onClick={() => setView('list')}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              view === 'list'
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            All Trackers
          </button>
          {activeTracker && (
            <>
              <button
                onClick={() => setView('tracker')}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  view === 'tracker'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {activeTracker.name}
              </button>
              <button
                onClick={() => setView('dashboard')}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                  view === 'dashboard'
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                Dashboard
              </button>
            </>
          )}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {view === 'list' && (
          <TrackerList
            trackers={trackers}
            activeTrackerId={activeTrackerId}
            onCreateTracker={handleCreateTracker}
            onSelectTracker={(id) => {
              setActiveTrackerId(id)
              setView('tracker')
            }}
            onDeleteTracker={handleDeleteTracker}
          />
        )}
        {view === 'tracker' && activeTracker && (
          <TrackerView tracker={activeTracker} onUpdate={handleUpdateTracker} />
        )}
        {view === 'dashboard' && activeTracker && (
          <Dashboard tracker={activeTracker} />
        )}
      </main>
    </div>
  )
}
