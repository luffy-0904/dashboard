import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { Review } from '@/context/store';

export interface ParsedData {
  sheets: string[];
  data: { [sheetName: string]: Review[] };
}

/**
 * Parses the uploaded file and returns the data in a structured format.
 * It supports both .xlsx and .csv files.
 * @param file The file to parse.
 * @returns A promise that resolves with the parsed data.
 */
export const parseFile = (file: File): Promise<ParsedData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      const binaryStr = event.target?.result;
      if (!binaryStr) {
        return reject(new Error("Could not read file."));
      }

      try {
        if (file.name.endsWith('.xlsx')) {
          const workbook = XLSX.read(binaryStr, { type: 'binary' });
          const sheets = workbook.SheetNames;
          const data = sheets.reduce((acc, sheetName) => {
            const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
            acc[sheetName] = sheetData as Review[];
            return acc;
          }, {} as { [sheetName: string]: Review[] });
          resolve({ sheets, data });
        } else if (file.name.endsWith('.csv')) {
          Papa.parse(file, {
            header: true,
            complete: (results) => {
              const data = { 'data': results.data as Review[] };
              resolve({ sheets: ['data'], data });
            },
            error: (error) => {
              reject(error);
            }
          });
        } else {
          reject(new Error("Unsupported file type. Please upload .xlsx or .csv files."));
        }
      } catch (e) {
        reject(e);
      }
    };

    reader.onerror = (error) => {
      reject(error);
    };

    if (file.name.endsWith('.xlsx')) {
      reader.readAsBinaryString(file);
    } else {
      reader.readAsText(file);
    }
  });
};
