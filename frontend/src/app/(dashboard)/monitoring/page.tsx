'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useSensors } from '@/context/SensorContext';
import { 
  Upload, 
  Trash2, 
  Loader2, 
  Search, 
  X,
  History as HistoryIcon,
  TrendingUp,
  Stethoscope,
  Info,
  Activity,
  AlertTriangle,
  Droplets,
  FlaskConical,
  CheckCircle
} from 'lucide-react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ScanResult {
  disease: string;
  confidence: string;
  treatment: string;
  prevention: string;
  date: string;
  imageUrl: string;
}

export default function MonitoringPage() {
  const { user } = useAuth();
  const { sensors } = useSensors();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('agro_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
      setResult(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/predict', { method: 'POST' });
      const data = await response.json();
      
      const newScan: ScanResult = {
        ...data,
        date: new Date().toLocaleDateString(),
        imageUrl: preview || ''
      };

      setResult(newScan);
      const updatedHistory = [newScan, ...history];
      setHistory(updatedHistory);
      localStorage.setItem('agro_history', JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Analysis failed', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearUpload = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  // Chart Data
  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Health Index (%)',
        data: [70, 75, 82, 80, 85, 92],
        borderColor: '#2d5a27',
        backgroundColor: 'rgba(45, 90, 39, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: false },
    },
    scales: {
      y: { min: 0, max: 100 }
    }
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Live Sensor Diagnosis Section */}
      <section className="glass" style={{ padding: '2rem', borderRadius: '20px', border: '1px solid var(--primary-light)' }}>
        <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
          <Activity size={24} color="var(--primary)" />
          <h3 style={{ margin: 0 }}>Live Sensor Diagnosis</h3>
          <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full ml-auto">REAL-TIME ANALYSIS ACTIVE</span>
        </div>

        <div className="grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {sensors.air.humidity > 80 && (
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '16px', background: '#fff7ed', borderLeft: '4px solid #f97316' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '0.8rem' }}>
                <AlertTriangle color="#f97316" size={20} />
                <span style={{ fontWeight: '700', color: '#9a3412' }}>High Humidity Risk</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#c2410c' }}>
                Humidity is at {sensors.air.humidity}%. Conditions are favorable for fungal growth (Late Blight). 
                Recommendation: Improve ventilation and avoid overhead irrigation.
              </p>
            </div>
          )}

          {sensors.soil.moisture < 30 && (
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '16px', background: '#fef2f2', borderLeft: '4px solid #ef4444' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '0.8rem' }}>
                <Droplets color="#ef4444" size={20} />
                <span style={{ fontWeight: '700', color: '#991b1b' }}>Water Stress Detected</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#b91c1c' }}>
                Soil moisture is low ({sensors.soil.moisture}%). Extended stress may lead to Blossom End Rot.
                Recommendation: Initiate irrigation immediately.
              </p>
            </div>
          )}

          {sensors.soil.pH > 7.5 && (
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '16px', background: '#f5f3ff', borderLeft: '4px solid #8b5cf6' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '0.8rem' }}>
                <FlaskConical color="#8b5cf6" size={20} />
                <span style={{ fontWeight: '700', color: '#5b21b6' }}>Alkalinity Warning</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#6d28d9' }}>
                Soil pH is {sensors.soil.pH}. Nutrients like Iron and Manganese may become unavailable.
                Recommendation: Apply sulfur-based soil amendments.
              </p>
            </div>
          )}

          {sensors.air.humidity <= 80 && sensors.soil.moisture >= 30 && sensors.soil.pH <= 7.5 && (
            <div className="glass" style={{ padding: '1.5rem', borderRadius: '16px', background: '#f0fdf4', borderLeft: '4px solid #22c55e', gridColumn: '1 / -1' }}>
              <div className="flex items-center gap-3" style={{ marginBottom: '0.8rem' }}>
                <CheckCircle color="#22c55e" size={20} />
                <span style={{ fontWeight: '700', color: '#166534' }}>Optimal Growing Conditions</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#15803d' }}>
                All sensor readings are within target thresholds. No immediate disease risks detected based on environmental data.
              </p>
            </div>
          )}
        </div>
      </section>
      <div className="grid" style={{ 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '2rem' 
      }}>
        {/* Left: Upload and Result */}
        <div className="flex flex-col gap-6">
          <section className="glass" style={{ padding: '2rem', borderRadius: '20px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Disease Detection</h3>
            
            {!preview ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                style={{ 
                  border: '2px dashed var(--border)', 
                  borderRadius: '16px', 
                  padding: '3rem 2rem', 
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'background 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.background = '#fcfdfb'}
                onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
              >
                <Upload size={48} color="var(--primary)" style={{ marginBottom: '1rem' }} />
                <p style={{ fontWeight: '600', marginBottom: '0.5rem' }}>Upload Crop Image</p>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Drag and drop or click to browse</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept="image/*" 
                  hidden 
                />
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div style={{ position: 'relative', width: '100%', height: '240px', borderRadius: '12px', overflow: 'hidden' }}>
                  <img src={preview} alt="Crop Sample" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  {!isAnalyzing && !result && (
                    <button 
                      onClick={clearUpload}
                      style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', color: 'white', padding: '0.5rem', borderRadius: '50%' }}
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
                
                {!result && (
                  <button 
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="flex items-center justify-center gap-2"
                    style={{ 
                      padding: '1rem', 
                      background: 'var(--primary)', 
                      color: 'white', 
                      borderRadius: '12px', 
                      fontWeight: '600' 
                    }}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        AI is analyzing image...
                      </>
                    ) : (
                      <>
                        <Search size={20} />
                        Run Analysis
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {result && (
              <div className="flex flex-col gap-4" style={{ marginTop: '2rem', borderTop: '1px solid var(--border)', paddingTop: '2rem' }}>
                <div className="flex justify-between items-center">
                  <div>
                    <p style={{ fontSize: '0.75rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Analysis result</p>
                    <h2 style={{ marginBottom: 0 }}>{result.disease}</h2>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Confidence</p>
                    <p style={{ fontWeight: '700', color: 'var(--success)', margin: 0 }}>{result.confidence}</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="glass" style={{ padding: '1rem', borderRadius: '12px', background: '#f0f4f0' }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>
                      <Stethoscope size={18} />
                      <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Treatment</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', margin: 0 }}>{result.treatment}</p>
                  </div>
                  <div className="glass" style={{ padding: '1rem', borderRadius: '12px', background: '#fdfce9' }}>
                    <div className="flex items-center gap-2" style={{ marginBottom: '0.5rem', color: '#854d0e' }}>
                      <Info size={18} />
                      <span style={{ fontWeight: '600', fontSize: '0.9rem' }}>Prevention</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', margin: 0 }}>{result.prevention}</p>
                  </div>
                </div>

                <button 
                  onClick={clearUpload}
                  style={{ 
                    padding: '0.8rem', 
                    borderRadius: '8px', 
                    border: '1px solid var(--border)', 
                    background: 'white',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem',
                    marginTop: '0.5rem'
                  }}
                >
                  Start New Scan
                </button>
              </div>
            )}
          </section>
        </div>

        {/* Right: Trends and History */}
        <div className="flex flex-col gap-8">
          <section className="glass" style={{ padding: '2rem', borderRadius: '20px' }}>
            <div className="flex items-center justify-between" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>Health Trend</h3>
              <TrendingUp size={20} color="var(--primary)" />
            </div>
            <div style={{ height: '200px' }}>
              <Line data={chartData} options={chartOptions} />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '1.5rem', textAlign: 'center' }}>
              Overall health improvement of {user?.cropType} over the last 6 months.
            </p>
          </section>

          <section className="glass" style={{ padding: '2rem', borderRadius: '20px' }}>
            <div className="flex items-center gap-2" style={{ marginBottom: '1.5rem' }}>
              <HistoryIcon size={20} color="var(--primary)" />
              <h3 style={{ margin: 0 }}>Scan History</h3>
            </div>
            
            <div className="flex flex-col gap-4" style={{ maxHeight: '400px', overflowY: 'auto', paddingRight: '0.5rem' }}>
              {history.length === 0 ? (
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No history found.</p>
              ) : (
                history.map((item, idx) => (
                  <div key={idx} className="flex gap-4" style={{ 
                    padding: '1rem', 
                    background: 'white', 
                    borderRadius: '12px',
                    border: '1px solid var(--border)' 
                  }}>
                    <img src={item.imageUrl} alt="Scan" style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: '700', fontSize: '0.9rem', margin: 0 }}>{item.disease}</p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>{item.date}</p>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        padding: '0.1rem 0.5rem', 
                        borderRadius: '10px',
                        background: item.disease === 'Healthy Crop' ? '#ecfdf5' : '#fef2f2',
                        color: item.disease === 'Healthy Crop' ? '#059669' : '#b91c1c',
                        fontWeight: '600'
                      }}>
                        {item.disease === 'Healthy Crop' ? 'Perfect' : 'Action Required'}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}
