## Setup Instructions

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Running Locally

```bash
npm run dev
```

### Building for Production

```bash
npm run build
npm run preview
```

## Dependencies

**Core:**

- React 18.2.0
- Vite 4.4.0

**UI:**

- Lucide React 0.263.1 (icons)
- Vanilla CSS with CSS custom properties (no frameworks)

## Implementation Notes

### Architecture

- Component-based React with utility functions
- CSS custom properties for design tokens (colors, typography, spacing, motion)
- Mock data in `src/data/mockData.js` for easy API integration

### Key Features

- Real-time search (name, producer, category)
- Multi-select filtering (category and status)
- Sorting (date, alphabetical)
- Version history with status workflow
- Skeleton loading states and empty state messaging
- Responsive design and full keyboard navigation

## Data Structure

### Product Object

```javascript
{
  id: string,
  name: string,
  category: string,
  producer: string,
  status: 'draft' | 'submitted' | 'published',
  declaredBy: string,
  declaredDate: ISO date string,
  lastUpdated: ISO date string,
  evidenceCount: number,
  versionHistory: [
    {
      version: number,
      date: ISO date string,
      status: 'draft' | 'submitted' | 'published',
      change: string
    }
  ]
}
```


## Key Assumptions

1. **Disclosure-vs-Verification**: The platform enables producers to declare information. Hedamo does not verify, certify, or endorse statements.

2. **Producer Attribution**: All information is attributed to the producer.

3. **Status as Workflow**: Draft/Submitted/Published indicate workflow position, not quality.

4. **Mock Data**: Full-featured testing without backend. Replace `mockData.js` with API calls when ready.

5. **No Authentication**: Current version has no user roles or admin dashboard.

