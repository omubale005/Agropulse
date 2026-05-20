'use client';

import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useSensors } from '@/context/SensorContext';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { Line } from 'react-chartjs-2';
import {
  Upload,
  MessageSquare,
  History,
  AlertTriangle,
  CheckCircle,
  Activity,
  CloudSun,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function DashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const { sensors } = useSensors();

  // Keep a short history of sensor readings for charting (last 10 updates)
  const [history, setHistory] = useState<Array<{ time: string; airTemp: number; soilMoisture: number; waterTemp: number }>>([]);

  useEffect(() => {
    const now = new Date();
    const entry = {
      time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      airTemp: sensors.air.temperature,
      soilMoisture: sensors.soil.moisture,
      waterTemp: sensors.water.temperature,
    };
    setHistory((prev) => {
      const updated = [...prev, entry];
      return updated.length > 10 ? updated.slice(updated.length - 10) : updated;
    });
  }, [sensors]);

  const chartData = {
    labels: history.map((h) => h.time),
    datasets: [
      {
        label: 'Air Temp (°C)',
        data: history.map((h) => h.airTemp),
        borderColor: '#ff5722',
        backgroundColor: 'rgba(255,87,34,0.1)',
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Soil Moisture (%)',
        data: history.map((h) => h.soilMoisture),
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76,175,80,0.1)',
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Water Temp (°C)',
        data: history.map((h) => h.waterTemp),
        borderColor: '#2196f3',
        backgroundColor: 'rgba(33,150,243,0.1)',
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: { legend: { position: 'top' as const } },
    scales: { y: { beginAtZero: true } },
  };

  const stats = [
    { label: 'Crop Health', value: 'Healthy', icon: CheckCircle, color: 'var(--success)' },
    { label: 'At Risk', value: '2 Areas', icon: AlertTriangle, color: 'var(--warning)' },
    { label: 'Growth Rate', value: '85%', icon: Activity, color: 'var(--primary)' },
  ];

  const suggestions = [
    { title: 'Increase Irrigation', desc: 'Forecast shows high temp. Increase water by 10%.', icon: CloudSun },
    { title: 'Pest Alert', desc: 'Neighboring farms reported Aphids. Stay vigilant.', icon: AlertTriangle },
    { title: 'Harvest Window', desc: 'Optimal harvest window opens in 12 days.', icon: CheckCircle },
  ];

  const recentUploads = [
    { id: 1, date: '2026-03-19', status: 'Healthy', crop: 'Corn' },
    { id: 2, date: '2026-03-18', status: 'At Risk', crop: 'Corn' },
    { id: 3, date: '2026-03-15', status: 'Healthy', crop: 'Corn' },
  ];

  return (
    <div className="flex flex-col gap-16">
      {/* Top Stats */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem' }}>
        {stats.map((stat) => (
          <div key={stat.label} className="card flex items-center gap-4" style={{ padding: '1.25rem 1.5rem' }}>
            <div style={{ background: `${stat.color}15`, color: stat.color, padding: '1rem', borderRadius: 'var(--radius-md)' }}>
              <stat.icon size={22} />
            </div>
            <div>
              <p className="label-md" style={{ marginBottom: '0.15rem', fontSize: '0.65rem' }}>{stat.label}</p>
              <h3 style={{ margin: 0, color: 'var(--on-surface)', fontSize: '1.4rem' }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </section>

      {/* Live Sensor Cards */}
      <section className="surface-low" style={{ padding: '3rem', borderRadius: 'var(--radius-xl)' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '2.5rem' }}>
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>Live Sensor Data</h3>
          <div className="flex items-center gap-2 px-3 py-1.5" style={{ fontSize: '0.7rem', fontWeight: '700', background: 'var(--surface-container-lowest)', borderRadius: 'var(--radius-full)', color: 'var(--primary)', boxShadow: 'var(--shadow-ambient)' }}>
            <Activity size={14} /> <span className="label-md" style={{ color: 'var(--primary)', fontSize: '0.65rem' }}>Monitoring Active</span>
          </div>
        </div>
        <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2.5rem' }}>
          <div className="card" style={{ padding: '1.25rem' }}>
            <p className="label-md" style={{ color: 'var(--primary)', marginBottom: '0.75rem', fontSize: '0.65rem' }}>Atmosphere</p>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-end">
                <span style={{ fontSize: '1.85rem', fontWeight: '700' }}>{sensors.air.temperature}°C</span>
                <span className="label-md" style={{ fontSize: '0.65rem' }}>Temp</span>
              </div>
              <div className="flex justify-between items-end">
                <span style={{ fontSize: '1.25rem', fontWeight: '600', opacity: 0.7 }}>{sensors.air.humidity}%</span>
                <span className="label-md" style={{ fontSize: '0.65rem' }}>Humidity</span>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding: '1.25rem' }}>
            <p className="label-md" style={{ color: 'var(--secondary)', marginBottom: '0.75rem', fontSize: '0.65rem' }}>Lithosphere</p>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-end">
                <span style={{ fontSize: '1.85rem', fontWeight: '700' }}>{sensors.soil.moisture}%</span>
                <span className="label-md" style={{ fontSize: '0.65rem' }}>Moisture</span>
              </div>
              <div className="flex justify-between items-end">
                <span style={{ fontSize: '1.25rem', fontWeight: '600', opacity: 0.7 }}>{sensors.soil.pH}</span>
                <span className="label-md" style={{ fontSize: '0.65rem' }}>pH Level</span>
              </div>
            </div>
          </div>
          <div className="card" style={{ padding: '1.25rem' }}>
            <p className="label-md" style={{ color: '#2196f3', marginBottom: '0.75rem', fontSize: '0.65rem' }}>Hydrosphere</p>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between items-end">
                <span style={{ fontSize: '1.85rem', fontWeight: '700' }}>{sensors.water.temperature}°C</span>
                <span className="label-md" style={{ fontSize: '0.65rem' }}>Temp</span>
              </div>
              <div className="flex justify-between items-end">
                <span style={{ fontSize: '1.1rem', fontWeight: '600', opacity: 0.7 }}>{sensors.water.pH} pH | {sensors.water.conductivity} µS</span>
                <span className="label-md" style={{ fontSize: '0.65rem' }}>Quality</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Combined Sensor Chart */}
      <section className="card" style={{ padding: '2rem' }}>
        <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-display)', fontSize: '1.15rem' }}>Sensor Trends</h3>
        <div style={{ height: '280px' }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      </section>

      {/* Main Grid for actions, weather, recent activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }} className="main-grid">
        {/* Left Column */}
        <div className="flex flex-col gap-12">
          <section>
            <div className="flex items-center gap-3" style={{ marginBottom: '1.5rem' }}>
              <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-full)', background: 'var(--primary-container)', color: 'var(--primary)' }}>
                <Lightbulb size={24} />
              </div>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Smart Suggestions</h3>
            </div>
            <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {suggestions.map((s) => (
                <div key={s.title} className="card flex flex-col justify-between" style={{ padding: '1.5rem' }}>
                  <div>
                    <div className="flex items-center gap-3" style={{ marginBottom: '1rem' }}>
                      <s.icon size={20} color="var(--primary)" />
                      <p className="label-md" style={{ color: 'var(--primary)', margin: 0 }}>{s.title}</p>
                    </div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--on-surface-variant)', marginBottom: '1.5rem', lineHeight: '1.5' }}>{s.desc}</p>
                  </div>
                  <button className="flex items-center gap-2" style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--secondary)', background: 'transparent', padding: 0, justifyContent: 'flex-start' }}>
                    EXPLORE DATA <ArrowRight size={16} />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Quick Actions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
              <Link href="/monitoring" className="card flex flex-col items-center gap-4 text-center" style={{ padding: '2.5rem 1.5rem', color: 'var(--primary)', fontWeight: '700', background: 'var(--surface-container-low)' }}>
                <div style={{ background: 'var(--surface-container-lowest)', padding: '1.25rem', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-ambient)' }}>
                  <Upload size={32} />
                </div>
                Analyze Crop
              </Link>
              <Link href="/chat" className="card flex flex-col items-center gap-4 text-center" style={{ padding: '2.5rem 1.5rem', color: 'var(--primary)', fontWeight: '700' }}>
                <div style={{ background: 'var(--primary-container)', padding: '1.25rem', borderRadius: 'var(--radius-full)' }}>
                  <MessageSquare size={32} />
                </div>
                Consult Assistant
              </Link>
              <Link href="/monitoring" className="card flex flex-col items-center gap-4 text-center" style={{ padding: '2.5rem 1.5rem', color: 'var(--on-surface-variant)', fontWeight: '700' }}>
                <div style={{ background: 'var(--surface-container-low)', padding: '1.25rem', borderRadius: 'var(--radius-full)' }}>
                  <History size={32} />
                </div>
                Archives
              </Link>
            </div>
          </section>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-12">
          <section className="hero-gradient card" style={{ padding: '2.5rem', color: 'var(--on-primary)' }}>
            <div className="flex justify-between items-center" style={{ marginBottom: '2.5rem' }}>
              <h3 style={{ color: 'var(--on-primary)', margin: 0, fontFamily: 'var(--font-display)' }}>Weather</h3>
              <CloudSun size={32} />
            </div>
            <div className="flex items-center gap-6" style={{ marginBottom: '2.5rem' }}>
              <span style={{ fontSize: '4rem', fontWeight: '700', lineHeight: 1 }}>24°C</span>
              <div>
                <p style={{ margin: 0, fontWeight: '700', fontSize: '1.25rem' }}>Partly Cloudy</p>
                <p className="label-md" style={{ margin: 0, color: 'var(--on-primary)', opacity: 0.8 }}>Wind: 12 km/h</p>
              </div>
            </div>
            <p style={{ fontSize: '1rem', opacity: 0.9, lineHeight: '1.6', fontWeight: '500' }}>Perfect weather for field observation. No rain expected.</p>
          </section>

          <section className="card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem', fontFamily: 'var(--font-display)' }}>Recent Activity</h3>
            <div className="flex flex-col gap-6">
              {recentUploads.map((upload) => (
                <div key={upload.id} className="flex justify-between items-center" style={{ paddingBottom: '1rem' }}>
                  <div>
                    <p style={{ fontWeight: '700', margin: 0, color: 'var(--on-surface)' }}>{upload.crop} Scan</p>
                    <p className="label-md" style={{ margin: 0 }}>{upload.date}</p>
                  </div>
                  <span className="label-md" style={{ padding: '0.4rem 0.8rem', borderRadius: 'var(--radius-full)', background: upload.status === 'Healthy' ? 'var(--primary-container)' : 'var(--secondary-container)', color: upload.status === 'Healthy' ? 'var(--primary)' : 'var(--on-secondary-container)' }}>{upload.status}</span>
                </div>
              ))}
            </div>
            <Link href="/monitoring" className="btn btn-secondary" style={{ width: '100%', marginTop: '1.5rem' }}>
              VIEW ALL HISTORY
            </Link>
          </section>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1100px) {
          .main-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
