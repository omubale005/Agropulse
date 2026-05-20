'use client';

import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';

// Define sensor data types
export interface AirSensorData {
  temperature: number; // °C
  humidity: number; // %
}

export interface SoilSensorData {
  moisture: number; // %
  pH: number; // pH value
}

export interface WaterSensorData {
  temperature: number; // °C
  pH: number; // pH value
  conductivity: number; // µS/cm
}

export interface SensorsState {
  air: AirSensorData;
  soil: SoilSensorData;
  water: WaterSensorData;
}

interface SensorContextProps {
  sensors: SensorsState;
}

const SensorContext = createContext<SensorContextProps | undefined>(undefined);

export const useSensors = (): SensorContextProps => {
  const context = useContext(SensorContext);
  if (!context) {
    throw new Error('useSensors must be used within a SensorProvider');
  }
  return context;
};

interface SensorProviderProps {
  children: ReactNode;
}

export const SensorProvider: React.FC<SensorProviderProps> = ({ children }) => {
  const generateRandom = (min: number, max: number, decimals = 1) => {
    const val = Math.random() * (max - min) + min;
    return parseFloat(val.toFixed(decimals));
  };

  const [sensors, setSensors] = useState<SensorsState>({
    air: { temperature: 25, humidity: 50 },
    soil: { moisture: 30, pH: 6.5 },
    water: { temperature: 22, pH: 7.0, conductivity: 500 },
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors({
        air: {
          temperature: generateRandom(15, 35),
          humidity: generateRandom(30, 80),
        },
        soil: {
          moisture: generateRandom(20, 60),
          pH: generateRandom(5.5, 8.0, 2),
        },
        water: {
          temperature: generateRandom(10, 30),
          pH: generateRandom(6.0, 8.5, 2),
          conductivity: generateRandom(200, 1500, 0),
        },
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SensorContext.Provider value={{ sensors }}>
      {children}
    </SensorContext.Provider>
  );
};
