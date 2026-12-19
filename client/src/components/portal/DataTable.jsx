import { useState, useMemo } from 'react';
import { Download, Printer, Search } from 'lucide-react';
import { exportToExcel, exportToPDF } from '../../lib/exportUtils';

export default function DataTable({ title, columns, data = [], emptyMessage = 'No records found.' }) {
  const [search, setSearch] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = useMemo(() => {
    return data.filter((row) => {
      if (fromDate || toDate) {
        const rawDate = row.created_at || row.payment_date;
        if (rawDate) {
          const d = new Date(rawDate).toISOString().slice(0, 10);
          if (fromDate && d < fromDate) return false;
          if (toDate && d > toDate) return false;
        }
      }
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return Object.values(row).some((val) => String(val ?? '').toLowerCase().includes(q));
    });
  }, [data, search, fromDate, toDate]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleExcel = () => exportToExcel(filtered, `${title.toLowerCase().replace(/\s+/g, '-')}.xlsx`);
  const handlePDF = () => {
    const headers = columns.map((c) => c.header);
    const rows = filtered.map((r) => columns.map((c) => String(r[c.accessor] ?? '-')));
    exportToPDF(title, headers, rows, `${title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  };

  return (
    <div className="bg-white border border-[#E5E7EB] shadow-xs">
      <div className="p-4 border-b border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 bg-[#F7F7F9] border border-[#E5E7EB] px-3 py-1.5 rounded text-xs w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-[#64748B]" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search..."
            className="bg-transparent focus:outline-none w-full"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <input
            type="date"
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setPage(1);
            }}
            title="From Date"
            className="px-2 py-1.5 border border-[#E5E7EB] bg-[#F7F7F9]"
          />
          <input
            type="date"
            value={toDate}
            onChange={(e) => {
              setToDate(e.target.value);
              setPage(1);
            }}
            title="To Date"
            className="px-2 py-1.5 border border-[#E5E7EB] bg-[#F7F7F9]"
          />
          <button
            type="button"
            onClick={handleExcel}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] hover:bg-[#F7F7F9]"
          >
            <Download className="w-3.5 h-3.5 text-[#111133]" />
            <span>Excel</span>
          </button>
          <button
            type="button"
            onClick={handlePDF}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] hover:bg-[#F7F7F9]"
          >
            <Download className="w-3.5 h-3.5 text-[#C9A66B]" />
            <span>PDF</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] hover:bg-[#F7F7F9]"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F7F7F9] border-b border-[#E5E7EB] text-[#64748B] uppercase tracking-wider">
              {columns.map((col) => (
                <th key={col.accessor} className="p-3.5 font-semibold">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-8 text-center text-[#64748B]">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginated.map((row, idx) => (
                <tr key={row.id || idx} className="hover:bg-[#F7F7F9]/60">
                  {columns.map((col) => (
                    <td key={col.accessor} className="p-3.5 text-[#252A28]">
                      {col.render ? col.render(row) : (row[col.accessor] ?? '-')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="p-3.5 border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#64748B]">
        <span>
          Showing {paginated.length} of {filtered.length} records
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-2.5 py-1 border border-[#E5E7EB] disabled:opacity-40"
          >
            Prev
          </button>
          <span>
            Page {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="px-2.5 py-1 border border-[#E5E7EB] disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
