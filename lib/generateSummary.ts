import { Review } from "@/context/store";

/**
 * In a real application, this function would interact with an AI service.
 * For now, it provides a placeholder for the API call.
 */
export async function generateSummary(aspect: string, reviews: Review[]): Promise<string> {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        aspect,
        reviews: reviews.map(r => r.Text),
      }),
    });

    if (!response.ok) {
      throw new Error('API call failed');
    }

    const data = await response.json();
    return data.summary;
  } catch (error) {
    console.error('Error generating summary:', error);
    return 'Failed to generate summary.';
  }
}
