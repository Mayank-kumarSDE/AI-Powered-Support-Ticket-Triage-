import { useState } from 'react';
import { TicketSubmit } from './components/TicketSubmit';
import { TicketResult } from './components/TicketResult';
import { TicketHistory } from './components/TicketHistory';
import type { Ticket } from './types';
import './index.css';

function App() {
  const [analyzedTicket, setAnalyzedTicket] = useState<Ticket | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const handleTicketAnalyzed = (ticket: Ticket) => {
    setAnalyzedTicket(ticket);
    setReloadKey(k => k + 1); // trigger history reload
  };

  return (
    <div style={{ maxWidth: '1000px', width: '100vw' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '2rem', textAlign: 'center' }}>
        AI Support Ticket Analyzer
      </h1>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
        <TicketSubmit onAnalyzed={handleTicketAnalyzed} />
        {analyzedTicket ? (
          <TicketResult ticket={analyzedTicket} />
        ) : (
          <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
            <p>Submit a ticket to see AI analysis results.</p>
          </div>
        )}
      </div>

      <TicketHistory key={reloadKey} />
    </div>
  );
}

export default App;
