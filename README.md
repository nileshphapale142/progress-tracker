# Interview Preparation Tracker

A comprehensive web application for tracking and managing your interview preparation progress across different problem sets and topics.

## Features

### Core Features
- **Multiple Tracker Templates**
  - DSA Tracker: Track data structure and algorithm problems
  - Amazon Leadership Principles Tracker: Prepare for behavioral rounds
  - Create custom trackers with your own templates

- **Dynamic Table Interface**
  - Add, edit, and delete rows seamlessly
  - Support for multiple column types: Text, Number, Link, Dropdown
  - Status tracking with color-coded badges
  - Inline cell editing with validation

- **Column Management**
  - Add custom columns to any tracker
  - Rename existing columns
  - Delete columns (except status)
  - Configure dropdown options for specific columns

### Dashboard & Analytics
- **Comprehensive Metrics**
  - Total problems, solved, review again, not started counts
  - Completion percentage tracking
  - Success rate calculations

- **Visual Analytics**
  - Status distribution pie chart
  - Difficulty distribution bar chart
  - Progress bars with visual indicators
  - Contribution heatmap showing problem-solving activity

### Additional Features
- **Problem Timer**
  - Timebox your problem-solving sessions
  - Play/pause functionality
  - Reset timer anytime

- **Data Export & Import**
  - Export trackers as JSON for backup and sharing
  - Export as CSV for spreadsheet analysis
  - Import previously exported trackers

- **Data Persistence**
  - localStorage-based storage (no backend required)
  - Automatic saving of all changes
  - Persistent across browser sessions

- **Dark Theme**
  - Eye-friendly dark mode by default
  - Carefully chosen color scheme for readability
  - Status badges with semantic colors

## Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nileshphapale142/progress-tracker.git
cd progress-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── globals.css         # Tailwind and design tokens
│   └── page.tsx            # Main application page
├── components/
│   ├── TrackerView.tsx     # Main tracker table component
│   ├── TrackerList.tsx     # Tracker selection and creation
│   ├── ColumnManager.tsx   # Column management UI
│   ├── Dashboard.tsx       # Analytics dashboard
│   ├── ContributionHeatmap.tsx # Activity visualization
│   ├── ProblemTimer.tsx    # Problem timer component
│   ├── ExportImport.tsx    # Export/import UI
│   └── StatsCard.tsx       # Reusable stats card
├── lib/
│   ├── types.ts            # TypeScript type definitions
│   ├── utils.ts            # Utility functions
│   ├── exportImport.ts     # Export/import logic
│   └── hooks/
│       └── useLocalStorage.ts # Custom localStorage hook
```

## Usage

### Creating a Tracker
1. Click on a template card to create a new tracker (DSA Tracker or Amazon LP Tracker)
2. The tracker opens automatically in the main view
3. Click "Manage Columns" to customize columns as needed

### Adding Problems
1. Click "Add Row" to add a new problem entry
2. Click any cell to edit it inline
3. For dropdown columns, select from predefined options
4. Press Enter to save or Escape to cancel

### Managing Columns
1. Click "Manage Columns" in the tracker view
2. Use "Add Column" to create new columns
3. Click on a column to rename it
4. Click the trash icon to delete columns (status column cannot be deleted)

### Viewing Analytics
1. Click the "Dashboard" tab while viewing a tracker
2. View metrics, charts, and contribution heatmap
3. Status distribution pie chart shows problem status breakdown
4. Difficulty distribution shows problems by difficulty level

### Using the Timer
1. Click "Timer" button in the header while viewing a tracker
2. Click "Start" to begin timing
3. Click "Pause" to pause the timer
4. Click reset icon to reset the timer to 0:00

### Exporting and Importing
1. Click "Export / Import" in the tracker view
2. **Export**: Download as JSON (for backup) or CSV (for spreadsheet)
3. **Import**: Select a previously exported JSON file to import

## Technology Stack

- **Frontend Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with dark theme
- **UI Components**: Custom components built with React
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React for consistent iconography
- **Storage**: Browser localStorage for persistence

## Browser Support

- Modern browsers with ES2020+ support
- localStorage support required
- Tested on Chrome, Firefox, Safari, and Edge

## Future Enhancements

- Cloud sync and backup
- Multi-device synchronization
- Confidence rating system for review again items
- Collaborative tracking
- More visualization options
- Mobile app version
- Advanced filtering and search

## Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues for bugs and feature requests.

## License

MIT License - See LICENSE file for details

## Support

For support, please open an issue on the GitHub repository.

## Roadmap

- Week 1-2: Foundation & Core Features ✓
- Week 3: Dashboard & Analytics ✓
- Week 4: Timer, Export/Import & Polish ✓
- Week 5+: Cloud Features & Advanced Features
