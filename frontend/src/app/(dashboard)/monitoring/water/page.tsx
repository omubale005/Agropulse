'use client';

import { useSensors } from '@/context/SensorContext';
import { ArrowLeft, Waves, Thermometer, FlaskConical, Zap, LineChart as ChartIcon } from 'lucide-react';
import Link from 'next/link';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function WaterMonitoringPage() {
  const { sensors } = useSensors();
  const { temperature, pH, conductivity } = sensors.water;
  const [history, setHistory] = useState<Array<{ time: string; temp: number; ph: number; cond: number }>>([]);

  useEffect(() => {
    const now = new Date();
    const entry = {
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      temp: temperature,
      ph: pH,
      cond: conductivity,
    };
    setHistory((prev) => [...prev, entry].slice(-20));
  }, [temperature, pH, conductivity]);

  const data = {
    labels: history.map(h => h.time),
    datasets: [
      {
        label: 'Water Temp (°C)',
        data: history.map(h => h.temp),
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33,150,243,0.1)',
        tension: 0.4,
      },
      {
        label: 'Conductivity (µS/cm)',
        data: history.map(h => h.cond),
        borderColor: '#fbc02d',
        backgroundColor: 'rgba(251,192,45,0.1)',
        tension: 0.4,
        yAxisID: 'y1',
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { type: 'linear', display: true, position: 'left', title: { display: true, text: 'Temp (°C)' } },
      y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'Conductivity' } },
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="p-2 glass rounded-full hover:bg-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">Irrigation Water Quality</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-blue-100 text-blue-600">
            <Thermometer size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Water Temp</p>
            <h2 className="text-3xl font-bold">{temperature}°C</h2>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-purple-100 text-purple-600">
            <FlaskConical size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Water pH</p>
            <h2 className="text-3xl font-bold">{pH}</h2>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-yellow-100 text-yellow-600">
            <Zap size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Conductivity</p>
            <h2 className="text-3xl font-bold">{conductivity} µS/cm</h2>
          </div>
        </div>
      </div>

      <section className="glass p-8 rounded-3xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ChartIcon size={20} className="text-primary" />
            Water Quality Trends
          </h3>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">LIVE</span>
        </div>
        <div style={{ height: '400px' }}>
          <Line data={data} options={options as any} />
        </div>
      </section>

      <div className="glass p-6 rounded-2xl">
        <h4 className="font-bold mb-4">Water Health Report</h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          The electrical conductivity is slightly above baseline but remains within the safe range for irrigation. 
          This could indicate a higher concentration of minerals in the current supply. 
          Monitor this level over the next 24 hours to ensure it doesn't spike and potentially lead to soil salinity issues.
        </p>
      </div>
    </div>
  );
}
