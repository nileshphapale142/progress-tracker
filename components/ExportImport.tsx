'use client'

import { useState, useRef } from 'react'
import { Tracker } from '@/lib/types'
import { exportTrackerAsJSON, exportTrackerAsCSV, importTrackerFromJSON, downloadFile, generateFilename } from '@/lib/exportImport'
import { Download, Upload, FileJson, FileText } from 'lucide-react'

interface ExportImportProps {
  tracker: Tracker
  onImport: (tracker: Tracker) => void
}

export default function ExportImport({ tracker, onImport }: ExportImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const handleExportJSON = () => {
    const content = exportTrackerAsJSON(tracker)
    const filename = generateFilename(tracker.name, 'json')
    downloadFile(content, filename, 'application/json')
  }

  const handleExportCSV = () => {
    const content = exportTrackerAsCSV(tracker)
    const filename = generateFilename(tracker.name, 'csv')
    downloadFile(content, filename, 'text/csv')
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const content = event.target?.result as string
        const imported = importTrackerFromJSON(content)
        if (imported) {
          onImport(imported)
          setIsOpen(false)
        } else {
          alert('Invalid tracker file format')
        }
      } catch (error) {
        alert('Error reading file')
      }
    }
    reader.readAsText(file)
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-black/30 transition-colors text-sm"
      >
        Export / Import
      </button>

      {isOpen && (
        <div className="mt-4 p-4 rounded-lg border border-border bg-black/50">
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-3">Export Tracker</h4>
              <div className="flex gap-2">
                <button
                  onClick={handleExportJSON}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                >
                  <FileJson className="w-4 h-4" />
                  JSON
                </button>
                <button
                  onClick={handleExportCSV}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  CSV
                </button>
              </div>
            </div>

            <div className="border-t border-border pt-4">
              <h4 className="font-semibold mb-3">Import Tracker</h4>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileSelect}
                className="hidden"
              />
              <button
                onClick={handleImportClick}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded border-2 border-dashed border-border text-foreground hover:border-primary hover:bg-black/30 transition-colors"
              >
                <Upload className="w-4 h-4" />
                Import JSON File
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
