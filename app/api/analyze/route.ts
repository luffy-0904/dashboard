import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { aspect, reviews } = await request.json();

    if (!aspect || !reviews) {
      return NextResponse.json({ error: 'Missing aspect or reviews data' }, { status: 400 });
    }

    // In a real application, you would send this data to a service like OpenAI or Gemini.
    // For this example, we'll just return a dummy summary.

    const summary = `This is a dummy AI-generated analysis for the aspect "${aspect}". Based on the provided reviews, the general sentiment is positive, with users frequently mentioning the product's effectiveness and ease of use. However, a few reviews noted concerns about the price. Overall, the product seems well-received for its ${aspect.toLowerCase()} qualities.`;

    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network delay

    return NextResponse.json({ summary });
  } catch (error) {
    console.error('Error in /api/analyze:', error);
    return NextResponse.json({ error: 'An internal server error occurred' }, { status: 500 });
  }
}
