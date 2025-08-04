"use client";

import { useStore } from '@/context/store';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SheetSelectorProps {
  onSheetSelect: (sheetName: string) => void;
}

export function SheetSelector({ onSheetSelect }: SheetSelectorProps) {
  const { sheets, selectedSheet } = useStore();

  if (sheets.length <= 1) {
    return null;
  }

  return (
    <div className="mt-4">
      <label htmlFor="sheet-selector" className="block text-sm font-medium text-gray-700">
        Select a sheet
      </label>
      <Select onValueChange={onSheetSelect} defaultValue={selectedSheet || ''}>
        <SelectTrigger id="sheet-selector" className="w-full">
          <SelectValue placeholder="Select sheet" />
        </SelectTrigger>
        <SelectContent>
          {sheets.map((sheet) => (
            <SelectItem key={sheet} value={sheet}>
              {sheet}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
