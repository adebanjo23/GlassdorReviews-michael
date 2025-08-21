# Company Review Dashboard

A modern, responsive React application that allows users to search for companies and view their Trustpilot reviews in an elegant, card-based interface.

## Screenshots

![Company Review Dashboard](./shots/1.png)

## Features

- **Company Search**: Search for companies using Trustpilot's company database
- **Real-time Results**: Get instant search results with loading states
- **Review Display**: View detailed company reviews in an elegant card layout
- **Responsive Design**: Fully responsive interface that works on all devices
- **Modern UI**: Built with Ant Design components and Tailwind CSS

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Library**: Ant Design
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios with React Query (@tanstack/react-query)
- **Form Handling**: React Hook Form with Zod validation
- **Date Utilities**: date-fns

## Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- Yarn or npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd searcher
```

2. Install dependencies:
```bash
yarn install
# or
npm install
```

3. Start the development server:
```bash
yarn dev
# or
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   ├── modules/          # Feature-specific components
│   │   ├── CompanyCard.tsx
│   │   ├── CompanyList.tsx
│   │   ├── ReviewCard.tsx
│   │   ├── ReviewsList.tsx
│   │   └── SearchBar.tsx
│   └── ui/              # Reusable UI components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── EmptyState.tsx
│       ├── LoadingState.tsx
│       └── Skeleton.tsx
├── core/                # API and React Query setup
│   ├── api.ts
│   ├── queries.ts
│   ├── queryClient.ts
│   └── QueryProvider.tsx
├── store/               # Zustand stores
│   ├── reviewsStore.ts
│   ├── searchStore.ts
│   └── uiStore.ts
├── types/               # TypeScript definitions
│   ├── api.ts
│   └── common.ts
└── utils/               # Utility functions
    ├── asyncUtils.ts
    ├── dataUtils.ts
    ├── dateUtils.ts
    ├── numberUtils.ts
    └── stringUtils.ts
```

## Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint
- `yarn type-check` - Run TypeScript compiler check

## Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint
- `yarn type-check` - Run TypeScript compiler check

## API Integration

This application integrates with Trustpilot APIs to fetch company data and reviews:

- **Company Search API**: Search for companies by name
- **Company Reviews API**: Fetch detailed reviews for specific companies

## Development Guidelines

### Component Architecture
- Keep components small and focused (Single responsibility principle)
- Use TypeScript interfaces for all props and data structures
- Separate UI components in `/src/components/ui/`
- Group feature components in `/src/components/modules/`

### State Management
- Use Zustand stores for global state management
- Keep stores focused on specific domains
- Implement proper TypeScript interfaces for store state

### Styling
- Use Tailwind CSS for styling
- Follow responsive design principles
- Maintain consistent spacing and design patterns

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
