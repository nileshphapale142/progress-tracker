import { Tracker } from './types'

export function exportTrackerAsJSON(tracker: Tracker): string {
  return JSON.stringify(tracker, null, 2)
}

export function exportTrackerAsCSV(tracker: Tracker): string {
  const columns = tracker.columns
  const headers = columns.map((c) => c.name).join(',')

  const rows = tracker.rows.map((row) => {
    return columns
      .map((col) => {
        const value = row.data[col.id]
        if (value === undefined || value === null) return ''
        const str = String(value)
        // Escape quotes and wrap in quotes if contains comma
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
          return `"${str.replace(/"/g, '""')}"`
        }
        return str
      })
      .join(',')
  })

  return [headers, ...rows].join('\n')
}

export function exportAllTrackersAsJSON(trackers: Tracker[]): string {
  return JSON.stringify({ trackers, exportedAt: new Date().toISOString() }, null, 2)
}

export function importTrackerFromJSON(jsonString: string): Tracker | null {
  try {
    const data = JSON.parse(jsonString)
    // Validate tracker structure
    if (data.id && data.name && data.columns && data.rows) {
      return data as Tracker
    }
    return null
  } catch {
    return null
  }
}

export function downloadFile(content: string, filename: string, type: string = 'text/plain') {
  const blob = new Blob([content], { type })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function generateFilename(trackerName: string, format: 'json' | 'csv'): string {
  const timestamp = new Date().toISOString().split('T')[0]
  const sanitized = trackerName.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase()
  return `${sanitized}_${timestamp}.${format}`
}
