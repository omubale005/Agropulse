'use client';

import { useSensors } from '@/context/SensorContext';
import { ArrowLeft, Thermometer, Droplets, Wind, LineChart as ChartIcon } from 'lucide-react';
import Link from 'next/link';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import { useEffect, useState } from 'react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function AirMonitoringPage() {
  const { sensors } = useSensors();
  const { temperature, humidity } = sensors.air;
  const [history, setHistory] = useState<Array<{ time: string; temp: number; hum: number }>>([]);

  useEffect(() => {
    const now = new Date();
    const entry = {
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      temp: temperature,
      hum: humidity,
    };
    setHistory((prev) => [...prev, entry].slice(-20));
  }, [temperature, humidity]);

  const data = {
    labels: history.map(h => h.time),
    datasets: [
      {
        label: 'Temperature (°C)',
        data: history.map(h => h.temp),
        borderColor: '#ff5722',
        backgroundColor: 'rgba(255,87,34,0.1)',
        tension: 0.4,
      },
      {
        label: 'Humidity (%)',
        data: history.map(h => h.hum),
        borderColor: '#00bcd4',
        backgroundColor: 'rgba(0,188,212,0.1)',
        tension: 0.4,
      }
    ]
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="p-2 glass rounded-full hover:bg-white transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold">Air Quality Monitoring</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-orange-100 text-orange-600">
            <Thermometer size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Temperature</p>
            <h2 className="text-3xl font-bold">{temperature}°C</h2>
          </div>
        </div>

        <div className="glass p-6 rounded-2xl flex items-center gap-4">
          <div className="p-4 rounded-xl bg-cyan-100 text-cyan-600">
            <Wind size={32} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Relative Humidity</p>
            <h2 className="text-3xl font-bold">{humidity}%</h2>
          </div>
        </div>
      </div>

      <section className="glass p-8 rounded-3xl">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ChartIcon size={20} className="text-primary" />
            Real-time Air Trends
          </h3>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">LIVE</span>
        </div>
        <div style={{ height: '400px' }}>
          <Line data={data} options={{ responsive: true, maintainAspectRatio: false, scales: { y: { beginAtZero: false } } }} />
        </div>
      </section>

      <div className="glass p-6 rounded-2xl">
        <h4 className="font-bold mb-4">Insights</h4>
        <p className="text-sm text-gray-600 leading-relaxed">
          The current air temperature and humidity levels are optimal for transpiration. 
          Monitor humidity levels closely; if they exceed 85%, the risk of fungal growth increases significantly.
        </p>
      </div>
    </div>
  );
}
