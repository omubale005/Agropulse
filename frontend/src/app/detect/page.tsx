'use client';

import { useState } from 'react';
import { Upload, Image as ImageIcon, Search, ShieldCheck, AlertTriangle, RefreshCw, X } from 'lucide-react';

export default function DetectPage() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    try {
      const formData = new FormData();
      formData.append('image', selectedImage);

      const response = await fetch('/api/detect', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Analysis failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (error: any) {
      console.error('--- Detection Diagnostic Report ---');
      console.error('Error Object:', error);
      console.error('URL Attempted:', '/api/detect');
      
      const errorMessage = error.message || 'Unknown network error';
      alert(`Diagnostic Info: ${errorMessage}\n\nPlease check your backend terminal for "Incoming Detection Request" logs.`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setPreviewUrl(null);
    setResult(null);
  };

  return (
    <div className="flex flex-col gap-12 max-w-5xl mx-auto">
      <section>
        <h2 style={{ fontFamily: 'var(--font-display)', marginBottom: '0.5rem' }}>Plant Disease Detection</h2>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: '1rem' }}>Upload a clear photo of the affected crop area for scientific AI analysis.</p>
      </section>

      {!result ? (
        <section className="card" style={{ padding: '4rem 2rem', border: '2px dashed var(--surface-container-high)', textAlign: 'center' }}>
          {previewUrl ? (
            <div className="flex flex-col items-center gap-6">
              <div style={{ position: 'relative', width: '100%', maxWidth: '400px', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-ambient)' }}>
                <img src={previewUrl} alt="Preview" style={{ width: '100%', display: 'block' }} />
                <button 
                  onClick={clearImage}
                  style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.5)', color: 'white', padding: '0.5rem', borderRadius: '50%' }}
                >
                  <X size={18} />
                </button>
              </div>
              <button 
                onClick={handleUpload}
                disabled={isAnalyzing}
                className="btn btn-primary"
                style={{ padding: '1rem 3rem' }}
              >
                {isAnalyzing ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw size={20} className="animate-spin" /> Analyzing Biological Patterns...
                  </span>
                ) : 'Run AI Diagnostic'}
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center gap-6 cursor-pointer">
              <div style={{ padding: '2rem', background: 'var(--primary-container)', color: 'var(--primary)', borderRadius: 'var(--radius-full)' }}>
                <Upload size={48} />
              </div>
              <div>
                <h3 style={{ margin: '0 0 0.5rem 0' }}>Drag and drop or click to upload</h3>
                <p className="label-md" style={{ color: 'var(--on-surface-variant)' }}>Supports JPG, PNG (Max 10MB)</p>
              </div>
              <input type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
            </label>
          )}
        </section>
      ) : (
        <section className="flex flex-col gap-12 animate-in">
          {/* Scientific Report Header */}
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div style={{ width: '100%', maxWidth: '300px', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-ambient)' }}>
              <img src={previewUrl!} alt="Analyzed Crop" style={{ width: '100%', display: 'block' }} />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div style={{ padding: '0.5rem', background: 'rgba(186, 26, 26, 0.1)', color: 'var(--error)', borderRadius: 'var(--radius-md)' }}>
                  <AlertTriangle size={24} />
                </div>
                <span className="label-md" style={{ color: 'var(--error)', fontWeight: '700', fontSize: '0.8rem' }}>PATHOGEN DETECTED</span>
              </div>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', marginBottom: '1rem' }}>{result.disease}</h1>
              <div className="flex gap-6 items-center">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={18} style={{ color: 'var(--primary)' }} />
                  <span className="label-md" style={{ fontWeight: '600' }}>Confidence: {result.confidence}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div style={{ width: '8px', height: '8px', background: 'var(--error)', borderRadius: '50%' }}></div>
                  <span className="label-md" style={{ fontWeight: '600' }}>Severity: {result.severity}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Diagnosis */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card" style={{ background: 'var(--surface-container-low)' }}>
              <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-display)' }}>Diagnosis Details</h3>
              <p style={{ lineHeight: '1.7', color: 'var(--on-surface-variant)' }}>{result.details}</p>
            </div>
            <div className="card" style={{ background: 'var(--primary-container)', borderColor: 'var(--primary)', borderWidth: '1px' }}>
              <h3 style={{ marginBottom: '1.5rem', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>Scientific Preventive Measures</h3>
              <ul className="flex flex-col gap-4">
                {result.prevention.map((item: string, i: number) => (
                  <li key={i} className="flex gap-3 items-start">
                    <div style={{ marginTop: '0.4rem', minWidth: '6px', height: '6px', background: 'var(--primary)', borderRadius: '50%' }}></div>
                    <span style={{ fontSize: '0.95rem', color: 'var(--on-primary-container)' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <button onClick={clearImage} className="btn" style={{ padding: '1rem 3rem', background: 'var(--surface-container-high)' }}>
              Start New Analysis
            </button>
          </div>
        </section>
      )}

      <style jsx>{`
        .animate-in {
          animation: slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
