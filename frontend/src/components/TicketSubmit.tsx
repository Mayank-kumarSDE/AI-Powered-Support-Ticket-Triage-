import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';
import type { Ticket } from '../types';

interface Props {
  onAnalyzed: (t: Ticket) => void;
}

export function TicketSubmit({ onAnalyzed }: Props) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (text.length < 5) {
       setError("Ticket must be at least 5 characters.");
       return;
    }
    setError('');
    setLoading(true);

    try {
      const res = await fetch('http://localhost:5000/tickets/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze ticket");
      
      if (typeof data.signals === 'string') {
         data.signals = JSON.parse(data.signals);
      }

      onAnalyzed(data);
      setText('');
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-panel animate-fade-in">
      <h2>New Ticket</h2>
      <textarea 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="Describe your issue..."
      />
      {error && <p style={{ color: 'var(--p0-color)', fontSize: '0.9rem' }}>{error}</p>}
      
      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button onClick={handleSubmit} disabled={loading || !text}>
          {loading ? <Loader2 className="spin" size={18} /> : <Send size={18} />}
          <span>{loading ? 'Analyzing...' : 'Analyze Ticket'}</span>
        </button>
      </div>
    </div>
  );
}
