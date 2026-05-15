'use client'

import { useState } from 'react'
import { Tracker, Row, Column } from '@/lib/types'
import { generateId, getStatusColor } from '@/lib/utils'
import { Plus, Trash2, ChevronDown } from 'lucide-react'
import ColumnManager from './ColumnManager'
import ExportImport from './ExportImport'

interface TrackerViewProps {
  tracker: Tracker
  onUpdate: (tracker: Tracker) => void
}

export default function TrackerView({ tracker, onUpdate }: TrackerViewProps) {
  const [editingCell, setEditingCell] = useState<{ rowId: string; columnId: string } | null>(null)
  const [editValue, setEditValue] = useState('')
  const [showColumnManager, setShowColumnManager] = useState(false)

  const handleAddRow = () => {
    const newRow: Row = {
      id: generateId(),
      data: {},
    }
    const updated = { ...tracker, rows: [...tracker.rows, newRow] }
    onUpdate(updated)
  }

  const handleDeleteRow = (rowId: string) => {
    const updated = { ...tracker, rows: tracker.rows.filter(r => r.id !== rowId) }
    onUpdate(updated)
  }

  const handleCellChange = (rowId: string, columnId: string, value: string) => {
    const updated = { ...tracker }
    const row = updated.rows.find(r => r.id === rowId)
    if (row) {
      const column = updated.columns.find(c => c.id === columnId)
      if (column?.type === 'number') {
        row.data[columnId] = value ? parseInt(value) : undefined
      } else {
        row.data[columnId] = value || undefined
      }
    }
    onUpdate(updated)
    setEditingCell(null)
  }

  const handleStartEdit = (rowId: string, columnId: string, currentValue: any) => {
    setEditingCell({ rowId, columnId })
    setEditValue(String(currentValue || ''))
  }

  const renderCellContent = (column: Column, value: any) => {
    if (column.type === 'link' && value) {
      const url = String(value).startsWith('http') ? String(value) : `https://${value}`
      return (
        <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">
          {value}
        </a>
      )
    }

    if (column.id === 'status' && value) {
      return (
        <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap inline-block ${getStatusColor(value)}`}>
          {value}
        </span>
      )
    }

    return <div className="truncate">{value || '—'}</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">{tracker.name}</h2>
        <div className="flex gap-2">
          <ExportImport tracker={tracker} onImport={onUpdate} />
          <button
            onClick={() => setShowColumnManager(!showColumnManager)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground hover:bg-black/30 transition-colors"
          >
            <ChevronDown className={`w-4 h-4 transition-transform ${showColumnManager ? 'rotate-180' : ''}`} />
            Manage Columns
          </button>
          <button
            onClick={handleAddRow}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Row
          </button>
        </div>
      </div>

      {showColumnManager && (
        <div className="mb-8 p-6 rounded-lg border border-border bg-black/50">
          <ColumnManager tracker={tracker} onUpdate={onUpdate} />
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-black/50">
              <th className="px-4 py-3 text-left font-semibold w-12"></th>
              {tracker.columns.map((column) => (
                <th
                  key={column.id}
                  className="px-4 py-3 text-left font-semibold text-muted-foreground border-r border-border last:border-r-0"
                >
                  {column.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tracker.rows.map((row, idx) => (
              <tr key={row.id} className="border-b border-border hover:bg-black/30 transition-colors">
                <td className="px-4 py-3 text-muted-foreground text-center">{idx + 1}</td>
                {tracker.columns.map((column) => {
                  const isEditing =
                    editingCell?.rowId === row.id && editingCell?.columnId === column.id
                  const currentValue = row.data[column.id]

                  return (
                    <td
                      key={`${row.id}-${column.id}`}
                      className="px-4 py-3 border-r border-border last:border-r-0"
                      onClick={() => handleStartEdit(row.id, column.id, currentValue)}
                    >
                      {isEditing ? (
                        <input
                          type={column.type === 'number' ? 'number' : 'text'}
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          onBlur={() => handleCellChange(row.id, column.id, editValue)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleCellChange(row.id, column.id, editValue)
                            } else if (e.key === 'Escape') {
                              setEditingCell(null)
                            }
                          }}
                          autoFocus
                          list={column.type === 'dropdown' ? `dropdown-${column.id}` : undefined}
                          className="w-full px-2 py-1 rounded bg-input text-foreground border border-primary outline-none"
                        />
                      ) : (
                        <div className="cursor-pointer hover:text-primary transition-colors">
                          {renderCellContent(column, currentValue)}
                        </div>
                      )}

                      {column.type === 'dropdown' && column.options && (
                        <datalist id={`dropdown-${column.id}`}>
                          {column.options.map((opt) => (
                            <option key={opt} value={opt} />
                          ))}
                        </datalist>
                      )}
                    </td>
                  )
                })}
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => handleDeleteRow(row.id)}
                    className="p-2 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tracker.rows.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <p className="mb-4">No rows yet. Click &quot;Add Row&quot; to get started!</p>
        </div>
      )}
    </div>
  )
}
