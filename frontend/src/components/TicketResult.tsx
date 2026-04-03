import { AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';
import type { Ticket } from '../types';

export function TicketResult({ ticket }: { ticket: Ticket }) {
  const isSecurity = ticket.category === 'Security';
  
  return (
    <div className={`glass-panel animate-fade-in ${isSecurity ? 'glow-urgent' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <h2 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isSecurity ? <ShieldAlert color="var(--p0-color)" /> : <CheckCircle color="var(--accent)" />}
          Analysis Result
        </h2>
        <span className={`tag ${ticket.priority.toLowerCase()}`}>{ticket.priority}</span>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div>
           <p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Category</p>
           <strong>{ticket.category}</strong>
        </div>
        <div>
           <p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Confidence</p>
           <strong>{Math.round(ticket.confidence * 100)}%</strong>
        </div>
        <div style={{ gridColumn: 'span 2' }}>
           <p style={{ margin: '0 0 4px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Urgency</p>
           {ticket.isUrgent ? (
             <span style={{ color: 'var(--p0-color)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 'bold' }}>
               <AlertCircle size={16} /> Marked as Urgent
             </span>
           ) : 'Normal'}
        </div>
      </div>

      <div style={{ marginTop: '1.5rem' }}>
        <p style={{ margin: '0 0 8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>Signals Triggered ({ticket.signals.length})</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {ticket.signals.map(s => (
            <span key={s} className="tag">{s}</span>
          ))}
          {ticket.signals.length === 0 && <span className="tag">No keywords detected</span>}
        </div>
      </div>
    </div>
  );
}
