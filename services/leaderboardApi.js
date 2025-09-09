const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper Funktion für fetch
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Leaderboard Service
export const leaderboardService = {
  // Alle Scores abrufen
  getAllScores: async () => {
    return await fetchAPI('/leaderboard');
  },

  // Neuen Score erstellen
  createScore: async (scoreData) => {
    return await fetchAPI('/leaderboard', {
      method: 'POST',
      body: JSON.stringify(scoreData)
    });
  },

  // Top 10 abrufen
  getTopPlayers: async () => {
    return await fetchAPI('/leaderboard/top');
  }
};