import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FiLightbulb, FiInfo, FiArrowRight, FiRefreshCw } from 'react-icons/fi';
import './Suggestions.css';

const Suggestions = () => {
  const { t } = useLanguage();
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedSuggestion, setExpandedSuggestion] = useState(null);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = () => {
    try {
      const savedAnalysis = localStorage.getItem('placewise_analysis');
      if (savedAnalysis) {
        const analysis = JSON.parse(savedAnalysis);
        setSuggestions(analysis.suggestions || []);
      } else {
        // Fallback to default suggestions if no analysis exists
        setSuggestions([
          {
            id: 1,
            text: t('suggestion1'),
            explanation: 'Natural lighting improves productivity and reduces eye strain.'
          },
          {
            id: 2,
            text: t('suggestion2'),
            explanation: 'Ceiling lights provide more uniform illumination across the room.'
          },
          {
            id: 3,
            text: t('suggestion3'),
            explanation: 'Rugs help define spaces and improve acoustics in the room.'
          },
          {
            id: 4,
            text: t('suggestion4'),
            explanation: 'Plants improve air quality and add natural elements to the space.'
          },
          {
            id: 5,
            text: t('suggestion5'),
            explanation: 'Better traffic flow makes the room more functional and accessible.'
          }
        ]);
      }
    } catch (err) {
      setError('Failed to load suggestions');
    } finally {
      setLoading(false);
    }
  };

  const toggleSuggestion = (id) => {
    setExpandedSuggestion(expandedSuggestion === id ? null : id);
  };

  const refreshSuggestions = () => {
    setLoading(true);
    setError('');
    // Simulate refresh delay
    setTimeout(() => {
      loadSuggestions();
    }, 1000);
  };

  if (loading) {
    return (
      <div className="suggestions-container">
        <div className="suggestions-header">
          <h2>{t('roomSuggestions')}</h2>
          <button
            className="btn btn-ghost refresh-btn"
            onClick={refreshSuggestions}
            disabled={loading}
          >
            <FiRefreshCw className={loading ? 'spinning' : ''} />
          </button>
        </div>
        <div className="loading">
          <div className="loading-spinner" />
          <p>Loading suggestions...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="suggestions-container">
        <div className="suggestions-header">
          <h2>{t('roomSuggestions')}</h2>
        </div>
        <div className="error">
          <p>{error}</p>
          <button className="btn btn-primary" onClick={refreshSuggestions}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (suggestions.length === 0) {
    return (
      <div className="suggestions-container">
        <div className="suggestions-header">
          <h2>{t('roomSuggestions')}</h2>
        </div>
        <div className="empty-state">
          <FiLightbulb className="empty-state-icon" />
          <h3>{t('noSuggestions')}</h3>
          <p>Take a photo of your room first to get personalized suggestions.</p>
          <button className="btn btn-primary" onClick={() => window.location.href = '/camera'}>
            Take Photo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="suggestions-container">
      <div className="suggestions-header">
        <h2>{t('roomSuggestions')}</h2>
        <button
          className="btn btn-ghost refresh-btn"
          onClick={refreshSuggestions}
          disabled={loading}
        >
          <FiRefreshCw className={loading ? 'spinning' : ''} />
        </button>
      </div>

      <div className="suggestions-list">
        {suggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className={`suggestion-card ${expandedSuggestion === suggestion.id ? 'expanded' : ''}`}
          >
            <div
              className="suggestion-header"
              onClick={() => toggleSuggestion(suggestion.id)}
            >
              <div className="suggestion-icon">
                <FiLightbulb />
              </div>
              <div className="suggestion-content">
                <h3 className="suggestion-title">{suggestion.text}</h3>
                <p className="suggestion-preview">
                  Click to see detailed explanation...
                </p>
              </div>
              <div className="suggestion-arrow">
                <FiArrowRight />
              </div>
            </div>

            {expandedSuggestion === suggestion.id && (
              <div className="suggestion-details">
                <div className="explanation-header">
                  <FiInfo />
                  <span>{t('suggestionExplanation')}</span>
                </div>
                <p className="explanation-text">{suggestion.explanation}</p>
                <div className="suggestion-actions">
                  <button className="btn btn-primary">
                    Apply Suggestion
                  </button>
                  <button className="btn btn-ghost">
                    Learn More
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="suggestions-footer">
        <p>These suggestions are based on AI analysis of your room photo.</p>
        <button
          className="btn btn-secondary"
          onClick={() => window.location.href = '/viewer'}
        >
          View in 3D
        </button>
      </div>
    </div>
  );
};

export default Suggestions;
