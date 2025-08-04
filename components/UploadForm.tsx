"use client";

import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useStore } from '@/context/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SheetSelector } from './SheetSelector';
import { useRouter } from 'next/navigation';
import { parseFile } from '@/lib/parseFile';
import { UploadCloud } from 'lucide-react';

export function UploadForm() {
  const { setFileData, setSelectedSheet, fileName } = useStore();
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  // Temporarily store all parsed sheets to switch between them
  const [parsedSheets, setParsedSheets] = useState<{[key: string]: any[]}>({});

  /**
   * Handles the file drop event.
   * It uses the `parseFile` utility to process the uploaded file.
   */
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) {
      setError("File not found.");
      return;
    }

    setError(null);
    try {
      const { sheets, data } = await parseFile(file);
      setParsedSheets(data);
      // Set the initial data in the store with the first sheet
      setFileData(file.name, sheets, data[sheets[0]]);
    } catch (e: any) {
      setError(e.message || "Error parsing file.");
      console.error(e);
    }
  }, [setFileData]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'text/csv': ['.csv'],
    },
    maxFiles: 1,
  });

  /**
   * Handles sheet selection from the dropdown.
   * Updates the global state with the data from the selected sheet.
   */
  const handleSheetSelect = (sheetName: string) => {
    setSelectedSheet(sheetName);
    useStore.setState({ data: parsedSheets[sheetName] });
  };

  /**
   * Navigates to the dashboard page.
   */
  const handleStartAnalysis = () => {
    router.push('/dashboard');
  };

  return (
    <Card className="w-full max-w-lg shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl">Upload Your Data</CardTitle>
        <CardDescription>Drag & drop your .xlsx or .csv file to begin analysis.</CardDescription>
      </CardHeader>
      <CardContent>
        <div
          {...getRootProps()}
          className={`flex flex-col justify-center items-center w-full h-48 px-6 text-center border-2 border-dashed rounded-md cursor-pointer transition-colors
          ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
        >
          <input {...getInputProps()} />
          <UploadCloud className={`h-12 w-12 mb-4 ${isDragActive ? 'text-primary' : 'text-muted-foreground'}`} />
          {isDragActive ? (
            <p className="text-primary">Drop the file here...</p>
          ) : (
            <div>
              <p className="font-semibold">Click to upload or drag and drop</p>
              <p className="text-xs text-muted-foreground">XLSX or CSV files supported</p>
            </div>
          )}
        </div>
        {fileName && <p className="mt-4 text-sm text-center text-muted-foreground">Loaded: {fileName}</p>}
        {error && <p className="mt-4 text-sm text-center text-destructive">{error}</p>}
        <SheetSelector onSheetSelect={handleSheetSelect} />
        <Button onClick={handleStartAnalysis} disabled={!fileName} className="w-full mt-6 font-semibold">
          Start Analysis
        </Button>
      </CardContent>
    </Card>
  );
}

