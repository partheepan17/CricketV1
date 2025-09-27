import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Clock, MapPin, Users, Play, Star, TrendingUp, Calendar, Tag } from 'lucide-react';

const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const HistoryExplorer = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [popularSearches, setPopularSearches] = useState([]);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMoment, setSelectedMoment] = useState(null);

  useEffect(() => {
    // Load default popular moments
    handleSearch('Dhoni sixes');
  }, []);

  const handleSearch = async (query = searchQuery) => {
    if (!query.trim()) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`${API_BASE}/api/search-history?query=${encodeURIComponent(query)}`);
      setSearchResults(response.data.results);
      setPopularSearches(response.data.popular_searches);
      setSearchSuggestions(response.data.search_suggestions);
    } catch (error) {
      console.error('Error searching history:', error);
    } finally {
      setLoading(false);
    }
  };

  const getMomentDetails = async (momentId) => {
    try {
      const response = await axios.get(`${API_BASE}/api/moment/${momentId}`);
      setSelectedMoment(response.data);
    } catch (error) {
      console.error('Error fetching moment details:', error);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    handleSearch(suggestion);
  };

  const getMatchTypeColor = (matchType) => {
    const colors = {
      'World Cup Final': 'bg-gold text-yellow-800 border-yellow-300',
      'World Cup': 'bg-yellow-100 text-yellow-800 border-yellow-300',
      'Asia Cup': 'bg-blue-100 text-blue-800 border-blue-300',
      'Various': 'bg-gray-100 text-gray-800 border-gray-300'
    };
    return colors[matchType] || 'bg-gray-100 text-gray-800 border-gray-300';
  };

  return (
    <div className="pt-20 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          Historic Moments Explorer
        </h1>
        
        {/* Search Section */}
        <div className="feature-card rounded-xl p-6 mb-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-semibold mb-4 text-center">
              Search Cricket History with Natural Language
            </h2>
            
            <div className="flex space-x-3 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 'Dhoni winning sixes', 'Sachin 200', 'Kapil catch 1983'"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <button
                onClick={() => handleSearch()}
                disabled={loading}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
            
            {/* Search Suggestions */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-sm text-gray-600">Try:</span>
              {searchSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Search Results */}
          <div className="lg:col-span-2">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="loading-spinner"></div>
              </div>
            ) : (
              <div className="space-y-6">
                {searchResults.map((moment) => (
                  <div key={moment.id} className="feature-card rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                          {moment.title}
                        </h3>
                        <p className="text-gray-600 mb-3 leading-relaxed">
                          {moment.description}
                        </p>
                      </div>
                      <div className="ml-4 flex-shrink-0">
                        <div className="text-right">
                          <div className="text-2xl font-bold text-blue-600">
                            {moment.relevance_score}
                          </div>
                          <div className="text-xs text-gray-500">relevance</div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Match Info */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="w-4 h-4 mr-1" />
                        {moment.date}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-1" />
                        {moment.venue}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Users className="w-4 h-4 mr-1" />
                        {moment.teams.join(' vs ')}
                      </div>
                      {moment.video_duration && (
                        <div className="flex items-center text-sm text-gray-600">
                          <Play className="w-4 h-4 mr-1" />
                          {moment.video_duration}
                        </div>
                      )}
                    </div>
                    
                    {/* Match Type Badge */}
                    <div className="mb-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getMatchTypeColor(moment.match_type)}`}>
                        {moment.match_type}
                      </span>
                    </div>
                    
                    {/* Key Stats */}
                    {moment.key_stats && (
                      <div className="bg-gray-50 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-gray-800 mb-2">Key Statistics</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                          {Object.entries(moment.key_stats).map(([key, value]) => (
                            <div key={key} className="text-center">
                              <div className="text-lg font-bold text-blue-600">{value}</div>
                              <div className="text-xs text-gray-600 capitalize">
                                {key.replace('_', ' ')}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Commentary */}
                    {moment.commentary && (
                      <div className="bg-blue-50 rounded-lg p-4 mb-4">
                        <h4 className="font-semibold text-blue-800 mb-2">Iconic Commentary</h4>
                        <p className="text-blue-700 italic">"{moment.commentary}"</p>
                      </div>
                    )}
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {moment.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="inline-block bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <button
                        onClick={() => getMomentDetails(moment.id)}
                        className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center"
                      >
                        View Details
                        <Star className="w-4 h-4 ml-1" />
                      </button>
                      
                      {moment.search_relevance && (
                        <div className="text-xs text-gray-500">
                          Search relevance: {moment.search_relevance}%
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                
                {searchResults.length === 0 && !loading && (
                  <div className="text-center py-12">
                    <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-600 mb-2">No results found</h3>
                    <p className="text-gray-500">Try different keywords or browse popular searches</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Popular Searches */}
            <div className="feature-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <TrendingUp className="w-5 h-5 text-red-500 mr-2" />
                Popular Searches
              </h3>
              <div className="space-y-3">
                {popularSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(search.term)}
                    className="w-full text-left p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-gray-800">{search.term}</span>
                      <span className="text-sm text-gray-500">{search.count.toLocaleString()}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Search Tips */}
            <div className="feature-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Tag className="w-5 h-5 text-blue-500 mr-2" />
                Search Tips
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p>Use player names: "Dhoni", "Sachin", "Kohli"</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p>Search by shot types: "sixes", "centuries", "catches"</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p>Include tournaments: "World Cup", "IPL", "Ashes"</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <p>Search by years: "1983", "2011", "2019"</p>
                </div>
              </div>
            </div>

            {/* Quick Categories */}
            <div className="feature-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Categories</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  'World Cups',
                  'Centuries', 
                  'Hat-tricks',
                  'Catches',
                  'Sixes',
                  'Rivalries',
                  'Finals',
                  'Records'
                ].map((category, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(category)}
                    className="p-2 text-sm bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Moment Details Modal */}
        {selectedMoment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-2xl font-bold text-gray-800">{selectedMoment.title}</h2>
                  <button
                    onClick={() => setSelectedMoment(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {selectedMoment.full_description}
                </p>
                
                {selectedMoment.detailed_stats && (
                  <div className="bg-blue-50 rounded-lg p-4 mb-6">
                    <h3 className="font-semibold text-blue-800 mb-3">Match Situation</h3>
                    <div className="grid md:grid-cols-2 gap-3 text-sm">
                      {Object.entries(selectedMoment.detailed_stats).map(([key, value]) => (
                        <div key={key}>
                          <span className="font-medium text-blue-700 capitalize">
                            {key.replace('_', ' ')}: 
                          </span>
                          <span className="text-blue-600 ml-1">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {selectedMoment.trivia && (
                  <div className="bg-yellow-50 rounded-lg p-4">
                    <h3 className="font-semibold text-yellow-800 mb-3">Did You Know?</h3>
                    <ul className="space-y-2">
                      {selectedMoment.trivia.map((fact, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-yellow-700">
                          <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryExplorer;