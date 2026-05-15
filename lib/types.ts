export type ColumnType = 'text' | 'number' | 'link' | 'dropdown' | 'status'

export interface Column {
  id: string
  name: string
  type: ColumnType
  options?: string[] // For dropdown type
}

export interface Row {
  id: string
  data: Record<string, string | number | undefined>
}

export interface Tracker {
  id: string
  name: string
  createdAt: string
  columns: Column[]
  rows: Row[]
}

export interface DashboardStats {
  totalProblems: number
  solved: number
  reviewAgain: number
  notStarted: number
}

export const TEMPLATES = {
  DSA: {
    name: 'DSA Tracker',
    columns: [
      { id: 'problem', name: 'Problem', type: 'text' as ColumnType },
      { id: 'status', name: 'Status', type: 'dropdown' as ColumnType, options: ['Not Started', 'Started', 'Solved', 'Review Again'] },
      { id: 'difficulty', name: 'Difficulty', type: 'dropdown' as ColumnType, options: ['Easy', 'Medium', 'Hard'] },
      { id: 'time', name: 'Time (mins)', type: 'number' as ColumnType },
      { id: 'link', name: 'Link', type: 'link' as ColumnType },
    ],
  },
  AMAZON_LP: {
    name: 'Amazon Leadership Principles',
    columns: [
      { id: 'principle', name: 'Principle', type: 'text' as ColumnType },
      { id: 'status', name: 'Status', type: 'dropdown' as ColumnType, options: ['Not Started', 'Started', 'Solved', 'Review Again'] },
      { id: 'story', name: 'Story', type: 'text' as ColumnType },
      { id: 'notes', name: 'Notes', type: 'text' as ColumnType },
      { id: 'link', name: 'Resource', type: 'link' as ColumnType },
    ],
  },
}
