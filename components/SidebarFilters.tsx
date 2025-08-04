"use client";

import { useStore } from '@/context/store';
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { BarChart, CheckSquare, DollarSign, Heart, Lightbulb } from 'lucide-react';

/**
 * Configuration for the aspect filters.
 * This makes it easy to add or remove filters in the future.
 */
const aspectConfig = [
  { name: 'Whitening Efficacy', icon: <Lightbulb className="h-4 w-4" /> },
  { name: 'Flavor', icon: <Heart className="h-4 w-4" /> },
  { name: 'Price', icon: <DollarSign className="h-4 w-4" /> },
  { name: 'Recommendation', icon: <CheckSquare className="h-4 w-4" /> },
  { name: 'Design', icon: <BarChart className="h-4 w-4" /> },
];

export function SidebarFilters() {
  const { data, setFilteredData, aspectFilters, setAspectFilters } = useStore();

  /**
   * Handles the change event for the checkboxes.
   * Updates the aspect filters in the global state.
   */
  const handleCheckedChange = (aspect: string) => {
    const newFilters = aspectFilters.includes(aspect)
      ? aspectFilters.filter(f => f !== aspect)
      : [...aspectFilters, aspect];
    setAspectFilters(newFilters);
  };

  /**
   * useEffect hook to filter the data when the aspect filters change.
   * This is where the main filtering logic resides.
   */
  useEffect(() => {
    if (aspectFilters.length === 0) {
      setFilteredData(data);
    } else {
      const filtered = data.filter(review =>
        aspectFilters.every(aspect => review[aspect] === 1)
      );
      setFilteredData(filtered);
    }
  }, [aspectFilters, data, setFilteredData]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filter by Aspect</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {aspectConfig.map(({ name, icon }) => (
          <div key={name} className="flex items-center space-x-3">
            <Checkbox
              id={name}
              checked={aspectFilters.includes(name)}
              onCheckedChange={() => handleCheckedChange(name)}
            />
            <div className="flex items-center gap-2">
              {icon}
              <Label htmlFor={name} className="text-sm font-medium leading-none cursor-pointer">
                {name}
              </Label>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
