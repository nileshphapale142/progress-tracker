'use client'

import { useState } from 'react'
import { Tracker, Column, ColumnType } from '@/lib/types'
import { generateId } from '@/lib/utils'
import { Plus, Trash2, X } from 'lucide-react'

interface ColumnManagerProps {
  tracker: Tracker
  onUpdate: (tracker: Tracker) => void
}

const COLUMN_TYPES: { value: ColumnType; label: string }[] = [
  { value: 'text', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'link', label: 'Link' },
  { value: 'dropdown', label: 'Dropdown' },
]

const DEFAULT_STATUS_OPTIONS = ['Not Started', 'Started', 'Solved', 'Review Again']

export default function ColumnManager({ tracker, onUpdate }: ColumnManagerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [newColumnName, setNewColumnName] = useState('')
  const [newColumnType, setNewColumnType] = useState<ColumnType>('text')
  const [dropdownOptions, setDropdownOptions] = useState('')
  const [editingColumn, setEditingColumn] = useState<string | null>(null)
  const [editName, setEditName] = useState('')

  const handleAddColumn = () => {
    if (!newColumnName.trim()) return

    const options =
      newColumnType === 'dropdown' ? dropdownOptions.split(',').map((o) => o.trim()) : undefined

    const newColumn: Column = {
      id: generateId(),
      name: newColumnName,
      type: newColumnType,
      options,
    }

    const updated = { ...tracker, columns: [...tracker.columns, newColumn] }
    onUpdate(updated)

    setNewColumnName('')
    setNewColumnType('text')
    setDropdownOptions('')
    setIsOpen(false)
  }

  const handleDeleteColumn = (columnId: string) => {
    const updated = { ...tracker }
    updated.columns = updated.columns.filter((c) => c.id !== columnId)
    // Remove column data from all rows
    updated.rows = updated.rows.map((row) => {
      const { [columnId]: _, ...rest } = row.data
      return { ...row, data: rest }
    })
    onUpdate(updated)
  }

  const handleRenameColumn = (columnId: string, newName: string) => {
    if (!newName.trim()) return

    const updated = { ...tracker }
    const column = updated.columns.find((c) => c.id === columnId)
    if (column) {
      column.name = newName
    }
    onUpdate(updated)
    setEditingColumn(null)
  }

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Columns</h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-1 rounded bg-primary/20 text-primary hover:bg-primary/30 transition-colors text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Column
        </button>
      </div>

      {isOpen && (
        <div className="p-4 rounded-lg border border-border bg-black/50 mb-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Column Name</label>
              <input
                type="text"
                value={newColumnName}
                onChange={(e) => setNewColumnName(e.target.value)}
                placeholder="e.g., Problem Name"
                className="w-full px-3 py-2 rounded bg-input text-foreground border border-border outline-none focus:border-primary transition-colors"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Column Type</label>
              <select
                value={newColumnType}
                onChange={(e) => setNewColumnType(e.target.value as ColumnType)}
                className="w-full px-3 py-2 rounded bg-input text-foreground border border-border outline-none focus:border-primary transition-colors"
              >
                {COLUMN_TYPES.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>

            {newColumnType === 'dropdown' && (
              <div>
                <label className="block text-sm font-medium mb-2">Options (comma-separated)</label>
                <input
                  type="text"
                  value={dropdownOptions}
                  onChange={(e) => setDropdownOptions(e.target.value)}
                  placeholder="e.g., Easy, Medium, Hard"
                  className="w-full px-3 py-2 rounded bg-input text-foreground border border-border outline-none focus:border-primary transition-colors"
                />
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={handleAddColumn}
                className="flex-1 px-4 py-2 rounded bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
              >
                Add Column
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 px-4 py-2 rounded border border-border text-foreground hover:bg-black/30 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {tracker.columns.map((column) => (
          <div key={column.id} className={`p-3 rounded border flex items-center justify-between group ${
            column.id === 'status' ? 'border-primary/30 bg-primary/10' : 'border-border bg-black/30'
          }`}>
            {editingColumn === column.id ? (
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  autoFocus
                  className="flex-1 px-2 py-1 rounded bg-input text-foreground border border-primary outline-none text-sm"
                />
                <button
                  onClick={() => handleRenameColumn(column.id, editName)}
                  className="px-2 py-1 rounded bg-primary text-primary-foreground text-sm"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingColumn(null)}
                  className="px-2 py-1 rounded border border-border text-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 cursor-pointer" onClick={() => {
                  setEditingColumn(column.id)
                  setEditName(column.name)
                }}>
                  <div className="font-medium text-sm">{column.name}</div>
                  <div className="text-xs text-muted-foreground">{column.type}</div>
                </div>
                {column.id !== 'status' && (
                  <button
                    onClick={() => handleDeleteColumn(column.id)}
                    className="p-1 rounded hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {tracker.columns.length === 0 && (
        <div className="text-center py-6 text-muted-foreground">
          <p>No custom columns. Add your first column above!</p>
        </div>
      )}
    </div>
  )
}
