import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const diseases = [
    {
      disease: 'Maize Lethal Necrosis (MLN)',
      confidence: '94.2%',
      treatment: 'Immediate removal and burning of infected plants. Standardize crop rotation.',
      prevention: 'Use certified disease-free seeds and control insect vectors like thrips and beetles.'
    },
    {
      disease: 'Common Rust',
      confidence: '88.7%',
      treatment: 'Apply recommended fungicides (e.g., strobilurins). Improve air circulation.',
      prevention: 'Plant resistant hybrids and manage irrigation to avoid leaf wetness late in the day.'
    },
    {
      disease: 'Northern Leaf Blight',
      confidence: '91.5%',
      treatment: 'Apply fungicides early. Incorporate residue into the soil to reduce inoculum.',
      prevention: 'Rotate with non-host crops and select resistant seed varieties.'
    },
    {
      disease: 'Healthy Crop',
      confidence: '99.1%',
      treatment: 'No treatment required. Maintain current management practices.',
      prevention: 'Continue regular monitoring and optimal nutrient management.'
    }
  ];

  // Randomly pick a disease for simulation
  const result = diseases[Math.floor(Math.random() * diseases.length)];

  return NextResponse.json(result);
}
