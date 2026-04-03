import { useEffect, useState } from 'react';
import type { Ticket } from '../types';

export function TicketHistory() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/tickets')
      .then(r => r.json())
      .then(data => {
         const parsed = data.map((t: any) => ({
           ...t,
           signals: typeof t.signals === 'string' ? JSON.parse(t.signals) : t.signals
         }));
         setTickets(parsed);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="glass-panel" style={{textAlign: 'center'}}>Loading history...</div>;

  return (
    <div className="glass-panel animate-fade-in">
      <h2>Recent Tickets</h2>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '12px' }}>ID</th>
              <th style={{ padding: '12px' }}>Preview</th>
              <th style={{ padding: '12px' }}>Category</th>
              <th style={{ padding: '12px' }}>Priority</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '12px', color: 'var(--text-muted)' }}>#{t.id}</td>
                <td style={{ padding: '12px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>
                  {t.text}
                </td>
                <td style={{ padding: '12px' }}>{t.category}</td>
                <td style={{ padding: '12px' }}>
                  <span className={`tag ${t.priority.toLowerCase()}`}>{t.priority}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tickets.length === 0 && <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No tickets evaluated yet</p>}
      </div>
    </div>
  );
}
