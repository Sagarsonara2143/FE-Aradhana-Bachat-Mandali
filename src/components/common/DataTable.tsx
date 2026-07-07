"use client";

import { useLocalize } from "@/lib/useLocalize";
import type { PlanTable } from "@/types";

// Responsive data table — scrolls horizontally on small screens so rows stay readable.
// Localizes its title, column headers, and note for the current locale.
export function DataTable({ table }: { table: PlanTable }) {
  const l = useLocalize();
  const columns = l(table.columns);
  return (
    <div>
      <h3 className="text-xl">{l(table.title)}</h3>
      <div className="border-primary-100 mt-4 overflow-x-auto rounded-2xl border">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-primary-50 text-primary-900">
              {columns.map((col) => (
                <th key={col} scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="border-primary-100 even:bg-cream/60 border-t odd:bg-white"
              >
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3 whitespace-nowrap text-slate-700">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-3 text-xs text-slate-500">{l(table.note)}</p>}
    </div>
  );
}
