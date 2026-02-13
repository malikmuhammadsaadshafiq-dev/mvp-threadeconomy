const API_ENDPOINT = '/api/ai';

export interface AIStyleSuggestion {
  suggestion: string;
  confidence: number;
}

export async function getStyleSuggestions(itemIds: string[]): Promise<AIStyleSuggestion[]> {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'style_suggestions',
        itemIds,
      }),
    });
    
    if (!response.ok) {
      throw new Error('AI request failed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('AI API Error:', error);
    return [];
  }
}

export async function analyzeWardrobeEfficiency(wardrobeData: any): Promise<any> {
  try {
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        action: 'analyze_efficiency',
        data: wardrobeData,
      }),
    });
    
    if (!response.ok) {
      throw new Error('AI analysis failed');
    }
    
    return await response.json();
  } catch (error) {
    console.error('AI Analysis Error:', error);
    return null;
  }
}