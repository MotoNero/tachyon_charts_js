// The chart in a React application: state holds the chart, the component draws each new one.
import { TachyonChart } from '@tachyon-charts/react';
import { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { waveChart } from './chart';

function App() {
  const [frequency, setFrequency] = useState(1);
  const [status, setStatus] = useState('loading');
  const chart = useMemo(() => waveChart(frequency), [frequency]);
  return (
    <>
      <button
        id="next"
        onClick={() => {
          setFrequency((f) => f + 1);
        }}
      >
        New data
      </button>
      <span id="status">{status}</span>
      <TachyonChart
        chart={chart}
        theme="auto"
        style={{ display: 'block', height: '420px' }}
        onReady={() => {
          setStatus('ready');
        }}
        onError={(message) => {
          setStatus(message);
        }}
      />
    </>
  );
}

const root = document.querySelector('#app');
if (root) {
  createRoot(root).render(<App />);
}
