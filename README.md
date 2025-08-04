# AI-Powered Data Analysis Dashboard

This is a Next.js application that allows users to upload Excel or CSV files, analyze the data, and visualize it through an interactive dashboard. The application uses AI to generate summaries of the data based on user-selected filters.

## Features

- **File Upload**: Upload `.xlsx` and `.csv` files.
- **Sheet Selection**: If an Excel file has multiple sheets, you can select which one to analyze.
- **Interactive Dashboard**: A dashboard with a sidebar for filtering and a main content area for visualizations.
- **Data Filtering**: Filter the data by various aspects/themes.
- **Data Visualization**:
  - Line chart for sentiment trend over time.
  - Bar chart for aspect frequency.
  - Pie chart for star rating distribution.
- **Paginated Table**: A paginated table to view the raw data.
- **AI-Generated Summaries**: Get AI-generated summaries of the data based on your filters.
- **Dark Mode**: The application is built with a dark theme for a better user experience.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) 14 (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/)
- **File Parsing**: [xlsx](https://www.npmjs.com/package/xlsx) and [papaparse](https://www.papaparse.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- **Theming**: [next-themes](https://www.npmjs.com/package/next-themes)

## Folder Structure

```
/
├── app/
│   ├── page.tsx              # Upload screen
│   ├── dashboard/page.tsx    # Dashboard screen
│   └── api/analyze/route.ts  # API endpoint for AI summary
├── components/
│   ├── UploadForm.tsx
│   ├── SheetSelector.tsx
│   ├── SidebarFilters.tsx
│   ├── ChartPanel.tsx
│   ├── ReviewTable.tsx
│   ├── AIGeneratedSummary.tsx
│   └── ThemeProvider.tsx
├── context/
│   └── store.ts              # Zustand store for state management
├── lib/
│   ├── parseFile.ts          # Utility for parsing uploaded files
│   └── generateSummary.ts    # Utility for fetching AI summary
└── ...
```

## Getting Started

### Prerequisites

- Node.js (v18 or later)
- npm or yarn

### Installation

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    ```
2.  Navigate to the project directory:
    ```bash
    cd <project-directory>
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Application

To run the application in development mode, use the following command:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## How to Use

1.  **Upload a file**: Drag and drop a `.xlsx` or `.csv` file onto the upload area, or click to select a file.
2.  **Select a sheet**: If the uploaded file is an Excel file with multiple sheets, a dropdown will appear to select a sheet.
3.  **Start Analysis**: Click the "Start Analysis" button to navigate to the dashboard.
4.  **Filter Data**: Use the checkboxes in the sidebar to filter the data by different aspects. The charts and table will update automatically.
5.  **View Visualizations**: Analyze the data through the various charts on the dashboard.
6.  **AI Summary**: The AI-generated summary will update based on the selected filters.

## API Endpoints

### `POST /api/analyze`

This endpoint generates an AI summary based on the provided data.

**Request Body:**

```json
{
  "aspect": "string",
  "reviews": ["string"]
}
```

**Response:**

```json
{
  "summary": "string"
}
```

This is a dummy endpoint that returns a mock summary. To use a real AI service, you can modify the `app/api/analyze/route.ts` file to call the OpenAI or Gemini API.