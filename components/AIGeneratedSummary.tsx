"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useStore } from '@/context/store';
import { Sparkles } from 'lucide-react';

export function AIGeneratedSummary() {
  const { filteredData, aspectFilters } = useStore();
  const [summary, setSummary] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const generateSummary = async () => {
      if (aspectFilters.length === 0 || filteredData.length === 0) {
        setSummary('');
        return;
      }

      setIsLoading(true);
      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            aspect: aspectFilters.join(', '),
            reviews: filteredData.map(r => r.Text),
          }),
        });
        const data = await response.json();
        setSummary(data.summary);
      } catch (error) {
        console.error('Failed to generate summary:', error);
        setSummary('Failed to generate summary.');
      } finally {
        setIsLoading(false);
      }
    };

    const timer = setTimeout(generateSummary, 500); // Debounce the API call
    return () => clearTimeout(timer);

  }, [filteredData, aspectFilters]);

  return (
    <Card className="bg-primary/10 border-primary/20">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <span>AI-Generated Analysis</span>
        </CardTitle>
        <CardDescription>A summary of the filtered reviews.</CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-muted-foreground animate-pulse">Generating summary...</p>
        ) : (
          <p className="text-sm">
            {summary || 'Select filters to generate a summary.'}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
