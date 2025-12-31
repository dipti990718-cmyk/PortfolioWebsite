import { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { parseDateValue } from '../utils/helpers';

export default function useNavData() {
  const [series, setSeries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const res = await fetch('/portfolio.xlsx');
        const buf = await res.arrayBuffer();
        const wb = XLSX.read(buf, { type: 'array' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1 });
        const headerRow = rows.findIndex((r) => r[0] === 'NAV Date');
        const dataRows = rows.slice(headerRow + 1).filter((r) => r[0] && r[1]);
        const parsed = dataRows
          .map(([rawDate, nav]) => {
            const date = parseDateValue(rawDate);
            const navNumber = Number(nav);
            return date && Number.isFinite(navNumber) ? { date, nav: navNumber } : null;
          })
          .filter(Boolean)
          .sort((a, b) => a.date - b.date);

        if (isMounted) setSeries(parsed);
      } catch {
        if (isMounted) setError('Unable to read portfolio.xlsx. Please ensure the file exists.');
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();
    return () => (isMounted = false);
  }, []);

  return { series, loading, error };
}
