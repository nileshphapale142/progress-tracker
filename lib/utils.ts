import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { Tracker, TEMPLATES, Row } from './types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11)
}

export function createTrackerFromTemplate(templateKey: keyof typeof TEMPLATES): Tracker {
  const template = TEMPLATES[templateKey]
  return {
    id: generateId(),
    name: template.name,
    createdAt: new Date().toISOString(),
    columns: JSON.parse(JSON.stringify(template.columns)),
    rows: [],
  }
}

export function getTrackerStats(rows: Row[]) {
  const solved = rows.filter(r => r.data.status === 'Solved').length
  const reviewAgain = rows.filter(r => r.data.status === 'Review Again').length
  const notStarted = rows.filter(r => !r.data.status || r.data.status === 'Not Started').length
  
  return {
    totalProblems: rows.length,
    solved,
    reviewAgain,
    notStarted,
  }
}

export function getStatusColor(status?: string | number): string {
  if (!status) return 'bg-gray-700 text-gray-300'
  
  const statusStr = String(status).toLowerCase()
  switch (statusStr) {
    case 'solved':
      return 'bg-green-900/30 text-green-300 border border-green-700'
    case 'review again':
      return 'bg-yellow-900/30 text-yellow-300 border border-yellow-700'
    case 'started':
      return 'bg-blue-900/30 text-blue-300 border border-blue-700'
    default:
      return 'bg-gray-700 text-gray-300'
  }
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
