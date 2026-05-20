import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { message } = await request.json();
  const lowerMsg = message.toLowerCase();

  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  let response = "I'm not sure about that. Could you provide more details about the symptoms or crop condition? I can help with issues like yellow leaves, pests, or irrigation.";

  if (lowerMsg.includes('yellow leaves')) {
    response = "Yellow leaves (chlorosis) in corn often indicate a nitrogen deficiency. I recommend soil testing and applying a nitrogen-rich fertilizer if confirmed.";
  } else if (lowerMsg.includes('pest') || lowerMsg.includes('insect')) {
    response = "It sounds like a pest issue. Check the underside of the leaves for aphids or mites. Organic neem oil spray can be an effective first step.";
  } else if (lowerMsg.includes('water') || lowerMsg.includes('irrigation')) {
    response = "For corn, consistent moisture is key during the silking stage. Ensure the soil is moist 2-3 inches deep, but avoid waterlogging.";
  } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
    response = "Hello! I am your AgroPulse AI Assistant. How can I help you with your farm today?";
  } else if (lowerMsg.includes('thank')) {
    response = "You're welcome! Happy farming. Don't hesitate to ask if you have more questions.";
  }

  return NextResponse.json({ reply: response });
}
