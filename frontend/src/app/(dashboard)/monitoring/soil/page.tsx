'use client';

import { useSensors } from '@/context/SensorContext';
import { ArrowLeft, Droplets, Thermometer, FlaskConical, LineChart as ChartIcon } from 'lucide-react';
import Link from 'next/link';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function SoilMonitoringPage() {
  const { sensors } = useSensors();
  const { moisture, pH } = sensors.soil;
  const [history, setHistory] = useState<Array<{ time: string; moisture: number; ph: number }>>([]);

  useEffect(() => {
    const now = new Date();
    const entry = {
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      moisture,
      ph: pH,
    };
    setHistory((prev) => [...prev, entry].slice(-20));
  }, [moisture, pH]);

  const data = {
    labels: history.map(h => h.time),
    datasets: [
      {
        label: 'Soil Moisture (%)',
        data: history.map(h => h.moisture),
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76,175,80,0.1)',
        tension: 0.4,
      },
      {
        label: 'Soil pH',
        data: history.map(h => h.ph),
        borderColor: '#9c27b0',
        backgroundColor: 'rgba(156,39,176,0.1)',
        tension: 0.4,
        yAxisID: 'y1',
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      y: { type: 'linear', display: true, position: 'left', title: { display: true, text: 'Moisture (%)' } },
      y1: { type: 'linear', display: true, position: 'right', grid: { drawOnChartArea: false }, title: { display: true, text: 'pH Level' } },
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="p-2 glass rounded-full hover:bg-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">Soil Condition Monitoring</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-green-100 text-green-600">
            <Droplets size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Soil Moisture</p>
            <h2 className="text-3xl font-bold">{moisture}%</h2>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-purple-100 text-purple-600">
            <FlaskConical size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Soil pH</p>
            <h2 className="text-3xl font-bold">{pH}</h2>
          </div>
        </div>
      </div>

      <section className="glass p-8 rounded-3xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ChartIcon size={20} className="text-primary" />
            Soil Trend Analysis
          </h3>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">LIVE</span>
        </div>
        <div style={{ height: '400px' }}>
          <Line data={data} options={options as any} />
        </div>
      </section>

      <div className="glass p-6 rounded-2xl">
        <h4 className="font-bold mb-4">Agronomist View</h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          The soil moisture levels are within the target range for the current growth stage. 
          The pH level is slightly acidic, which is ideal for nitrogen uptake in most field crops. 
          No amendments are recommended at this time.
        </p>
      </div>
    </div>
  );
}
