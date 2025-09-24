import React, { useEffect, useState } from 'react';

const BASE = 'http://localhost:8081';

export default function QueryTable({ path, columns, title }) {
  const [rows, setRows] = useState([]);
  const [err, setErr] = useState('');

  useEffect(() => {
    let alive = true;
    fetch(`${BASE}${path}`)
      .then(r => { if (!r.ok) throw new Error(`${r.status} ${r.statusText}`); return r.json(); })
      .then(data => { if (alive) setRows(Array.isArray(data) ? data : []); })
      .catch(e => { if (alive) setErr(e.message); });
    return () => { alive = false; };
  }, [path]);

  return (
    <section style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 8 }}>{title}</h2>
      {err && <div style={{ color: 'crimson', marginBottom: 8 }}>Error: {err}</div>}
      <div style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', minWidth: 700 }}>
          <thead>
            <tr>
              {columns.map(c => (
                <th key={c.key} style={{ textAlign: 'left', borderBottom: '1px solid #ddd', padding: 8 }}>
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr><td colSpan={columns.length} style={{ padding: 12, color: '#666' }}>No rows</td></tr>
            ) : rows.map((row, i) => (
              <tr key={row.id ?? row.fID ?? row.Fid ?? row.Rid ?? row.Tid ?? i}>
                {columns.map(c => (
                  <td key={c.key} style={{ padding: 8, borderBottom: '1px solid #f3f3f3' }}>
                    {String(row[c.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
