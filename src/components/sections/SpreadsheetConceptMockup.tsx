"use client";

import { useState } from "react";
import {
  Download,
  Filter,
  GripVertical,
  Lock,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { sohamExcelConcept } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Product-interface showcase component for Soham Excel (interactive
 * spreadsheet management and Gemini AI assistance).
 */
export function SpreadsheetConceptMockup() {
  const data = sohamExcelConcept;
  const [selectedRowId, setSelectedRowId] = useState<string>(
    data.rows[2]?.id ?? data.rows[0].id
  );

  const selectedIndex = Math.max(
    0,
    data.rows.findIndex((row) => row.id === selectedRowId)
  );
  const selectedRow = data.rows[selectedIndex] ?? data.rows[0];
  const selectedAvg = (
    (selectedRow.math + selectedRow.science + selectedRow.english) /
    3
  ).toFixed(1);

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-[#070511]/92 shadow-[0_24px_70px_-28px_rgba(0,0,0,0.96),0_0_46px_-26px_rgba(147,51,255,0.42)] backdrop-blur-md">
      {/* Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/[0.07] bg-[#0C071A]/95 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#B44AFF]/60" />
          </div>
          <span className="h-3.5 w-px bg-white/[0.1]" aria-hidden="true" />
          <span className="font-mono text-[11.5px] font-medium tracking-[0.02em] text-[#EFEBF8]">
            {data.appName}
          </span>
          <span className="hidden items-center gap-1 rounded-full border border-[#B44AFF]/30 bg-[#9333FF]/[0.12] px-2.5 py-0.5 text-[10px] font-medium text-[#D8B4FE] sm:inline-flex">
            <Lock className="h-2.5 w-2.5" strokeWidth={2.2} />
            Password Protected
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.09] bg-white/[0.03] px-2.5 py-1 text-[10.5px] font-medium text-[#C0BBCF]">
            <Upload className="h-3 w-3 text-[#93C5FD]" strokeWidth={1.85} />
            Import .xlsx
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#B44AFF]/34 bg-[#9333FF]/[0.14] px-2.5 py-1 text-[10.5px] font-medium text-[#E9D5FF]">
            <Download className="h-3 w-3" strokeWidth={1.85} />
            Export .xlsx
          </span>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] bg-[#080614]/85 px-4 py-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[10.5px] font-medium text-[#E6E3F4]">
            <Plus className="h-3 w-3 text-[#C084FC]" strokeWidth={2} />
            Add Record
          </span>
          <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.06] px-2 py-1 text-[10.5px] text-[#9A94B2]">
            <Trash2 className="h-3 w-3" strokeWidth={1.8} />
            Remove
          </span>
          <span className="hidden items-center gap-1 rounded-md border border-white/[0.06] px-2 py-1 text-[10.5px] text-[#9A94B2] sm:inline-flex">
            <Filter className="h-3 w-3" strokeWidth={1.8} />
            Filter
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-md border border-white/[0.07] bg-[#05030C] px-2.5 py-1 text-[10.5px] text-[#837D9B] sm:inline-flex">
            <Search className="h-3 w-3" strokeWidth={1.8} />
            Search student…
          </span>
          <span className="rounded-md border border-white/[0.08] bg-[#05030C] px-2 py-0.5 font-mono text-[10px] text-[#C4B5FD]">
            B{selectedIndex + 2}
          </span>
        </div>
      </div>

      {/* Main Split — Spreadsheet Grid + Gemini AI Sidebar */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.95fr]">
        <div className="overflow-x-auto border-b border-white/[0.06] xl:border-r xl:border-b-0">
          <table className="w-full min-w-[460px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/[0.07] bg-[#0B0718]/90">
                <th className="w-7 px-1.5 py-2 text-center font-mono text-[10px] text-[#6A6482]">
                  #
                </th>
                {data.columns.map((col, idx) => (
                  <th
                    key={col}
                    className="border-l border-white/[0.05] px-2.5 py-2 text-[10px] font-medium tracking-[0.04em] text-[#9B95B5] uppercase"
                  >
                    <span className="mr-1 font-mono text-[9px] text-[#6A6482]">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.rows.map((row) => {
                const isSelected = row.id === selectedRow.id;
                return (
                  <tr
                    key={row.id}
                    tabIndex={0}
                    aria-selected={isSelected}
                    onClick={() => setSelectedRowId(row.id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setSelectedRowId(row.id);
                      }
                    }}
                    className={cn(
                      "cursor-pointer border-b border-white/[0.045] transition-colors duration-150 last:border-b-0 focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-[#B44AFF]/70",
                      isSelected
                        ? "bg-[#9333FF]/[0.13]"
                        : "hover:bg-white/[0.025]"
                    )}
                  >
                    <td className="px-1 py-2.5 text-center">
                      <GripVertical
                        className={cn(
                          "mx-auto h-3.5 w-3.5 transition-colors",
                          isSelected ? "text-[#C084FC]" : "text-[#585370]"
                        )}
                        strokeWidth={1.75}
                      />
                    </td>
                    <td className="border-l border-white/[0.045] px-2.5 py-2.5 font-mono text-[11px] text-[#B8B2CF]">
                      {row.rollNo}
                    </td>
                    <td
                      className={cn(
                        "border-l border-white/[0.045] px-2.5 py-2.5 text-[11.5px] font-medium whitespace-nowrap",
                        isSelected
                          ? "text-[#FFFFFF] shadow-[inset_0_0_0_1px_rgba(180,74,255,0.52)]"
                          : "text-[#E2DFEE]"
                      )}
                    >
                      {row.student}
                    </td>
                    <td className="border-l border-white/[0.045] px-2.5 py-2.5 font-mono text-[11px] text-[#D7D3E6]">
                      {row.math}
                    </td>
                    <td className="border-l border-white/[0.045] px-2.5 py-2.5 font-mono text-[11px] text-[#D7D3E6]">
                      {row.science}
                    </td>
                    <td className="border-l border-white/[0.045] px-2.5 py-2.5 font-mono text-[11px] text-[#D7D3E6]">
                      {row.english}
                    </td>
                    <td className="border-l border-white/[0.045] px-2.5 py-2.5">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium whitespace-nowrap",
                          row.status === "Verified"
                            ? "bg-emerald-500/[0.12] text-emerald-300"
                            : "bg-fuchsia-500/[0.14] text-fuchsia-300"
                        )}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] bg-[#06040F] px-3.5 py-2 text-[10.5px] text-[#807A9A]">
            <span>{data.rows.length} records</span>
            <span className="font-mono text-[#A8A2BF]">
              Roll {selectedRow.rollNo} · Avg {selectedAvg}
            </span>
          </div>
        </div>

        {/* Gemini AI Assistance Sidebar */}
        <div className="flex flex-col justify-between bg-[#080515]/88 p-4">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-[#9333FF]/32 to-[#E044FF]/20 ring-1 ring-[#C084FC]/32">
                  <Sparkles className="h-3.5 w-3.5 text-[#E879F9]" strokeWidth={1.9} />
                </span>
                <span className="text-[11.5px] font-medium text-[#F1EEFA]">
                  Gemini AI Assistant
                </span>
              </div>
              <span className="font-mono text-[9.5px] text-[#86809E]">
                Roll {selectedRow.rollNo}
              </span>
            </div>

            <div className="space-y-2.5">
              <div className="ml-3 rounded-xl rounded-tr-sm border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-[11px] leading-[1.5] text-[#D9D4E8]">
                {data.aiPrompt}
              </div>
              <div className="mr-1 rounded-xl rounded-tl-sm border border-[#B44AFF]/24 bg-[#9333FF]/[0.1] px-3 py-2 text-[11px] leading-[1.55] text-[#ECE6FC]">
                {data.aiResponse}
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-[#05030C]/75 px-2.5 py-2 text-[10.5px] text-[#9E98B6]">
                Selected:{" "}
                <span className="font-medium text-[#E9E4F7]">
                  {selectedRow.student}
                </span>{" "}
                · avg <span className="font-mono text-[#D8B4FE]">{selectedAvg}</span>
              </div>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-between rounded-lg border border-white/[0.09] bg-[#05030C] px-3 py-2 text-[10.5px] text-[#7B7594]">
            <span>Ask about student records…</span>
            <span className="rounded bg-[#9333FF]/25 px-1.5 py-0.5 font-mono text-[9px] text-[#E9D5FF]">
              AI
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
