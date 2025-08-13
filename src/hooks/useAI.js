
import { useState } from 'react';

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);


  const getAISuggestions = async (currentText) => {
    setIsLoading(true);
    try {
      const response = await simulateAIRequest(currentText);
      return response.suggestion;
    } catch (error) {
      console.error('AI suggestion error:', error);
      return '';
    } finally {
      setIsLoading(false);
    }
  };

  // Mock AI response based on current text
  const simulateAIRequest = (text) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const suggestions = [
          "Consider adding more details about your experience.",
          "This might be more engaging with a personal anecdote.",
          "You could ask your readers a question to increase engagement.",
          "Try including a call-to-action to get more responses.",
          "This topic might benefit from some relevant statistics."
        ];
        resolve({
          suggestion: suggestions[Math.floor(Math.random() * suggestions.length)]
        });
      }, 1500); // Simulate network delay
    });
  };

  return { getAISuggestions, isLoading };
};