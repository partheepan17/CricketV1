import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// Import icons
import { 
  Home, 
  BarChart3, 
  TrendingUp, 
  Heart, 
  Trophy, 
  MessageCircle, 
  DollarSign, 
  Search,
  Menu,
  X,
  Cricket,
  Users,
  Activity,
  Star
} from 'lucide-react';

// API Base URL
const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

// Navigation Component
const Navigation = ({ currentPath, mobileMenuOpen, setMobileMenuOpen }) => {
  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/what-if', label: 'What If', icon: BarChart3 },
    { path: '/players', label: 'Player Hub', icon: Users },
    { path: '/sentiment', label: 'Fan Zone', icon: Heart },
    { path: '/coach', label: 'Coach Me', icon: Trophy },
    { path: '/commentary', label: 'Commentary', icon: MessageCircle },
    { path: '/stocks', label: 'Stocks', icon: DollarSign },
    { path: '/history', label: 'History', icon: Search }
  ];

  return (
    <nav className="navbar fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
            <Cricket className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-gray-800">CricketVerse</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={`flex items-center space-x-1 px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPath === path
                  ? 'bg-green-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="px-4 py-2 space-y-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Link
                key={path}
                to={path}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                  currentPath === path
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

// Home Page Component
const HomePage = () => {
  const [liveMatches, setLiveMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLiveMatches();
  }, []);

  const fetchLiveMatches = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/live-matches`);
      setLiveMatches(response.data.matches);
    } catch (error) {
      console.error('Error fetching live matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const features = [
    {
      title: 'What If Simulator',
      description: 'Replay matches with different outcomes using AI',
      icon: BarChart3,
      path: '/what-if',
      color: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Player Predictor', 
      description: 'Discover rising stars with AI analysis',
      icon: TrendingUp,
      path: '/players',
      color: 'from-green-500 to-teal-600'
    },
    {
      title: 'Fan Sentiment',
      description: 'Real-time mood tracking during matches',
      icon: Heart,
      path: '/sentiment', 
      color: 'from-pink-500 to-red-600'
    },
    {
      title: 'Skills Coach',
      description: 'AI-powered coaching for your cricket skills',
      icon: Trophy,
      path: '/coach',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      title: 'Fan Commentary',
      description: 'Join the conversation with cricket fans',
      icon: MessageCircle,
      path: '/commentary',
      color: 'from-indigo-500 to-blue-600'
    },
    {
      title: 'Player Stocks',
      description: 'Trade cricket players like stocks',
      icon: DollarSign,
      path: '/stocks',
      color: 'from-emerald-500 to-green-600'
    }
  ];

  return (
    <div className="pt-20 pb-8">
      {/* Hero Section */}
      <div className="hero-section text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="hero-title text-5xl md:text-6xl font-bold mb-6 fade-in">
            Welcome to <span className="text-yellow-300">CricketVerse</span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl mb-8 opacity-90 fade-in">
            AI-powered cricket analytics that blends data, fun, and community
          </p>
          <div className="flex flex-wrap justify-center gap-4 fade-in">
            <Link
              to="/what-if"
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 hover-lift"
            >
              Try What If Simulator
            </Link>
            <Link
              to="/players"
              className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              Discover Players
            </Link>
          </div>
        </div>
      </div>

      {/* Live Matches Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Live Matches</h2>
        
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <div className="loading-spinner"></div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {liveMatches.map((match) => (
              <div key={match.id} className="feature-card rounded-xl p-6 hover-lift">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-green-500" />
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      match.status === 'live' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                    }`}>
                      {match.status === 'live' ? 'LIVE' : 'COMPLETED'}
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">{match.date}</span>
                </div>
                
                <div className="text-center">
                  <div className="text-lg font-semibold text-gray-800 mb-2">
                    {match.team1} vs {match.team2}
                  </div>
                  <div className="text-2xl font-bold text-blue-600 mb-4">
                    {match.score.team1} | {match.score.team2}
                  </div>
                  
                  {/* Sentiment Bar */}
                  <div className="space-y-2">
                    <div className="text-sm text-gray-600">Fan Sentiment</div>
                    <div className="flex rounded-full overflow-hidden h-3">
                      <div 
                        className="sentiment-positive" 
                        style={{width: `${match.sentiment.positive * 100}%`}}
                      ></div>
                      <div 
                        className="sentiment-neutral" 
                        style={{width: `${match.sentiment.neutral * 100}%`}}
                      ></div>
                      <div 
                        className="sentiment-negative" 
                        style={{width: `${match.sentiment.negative * 100}%`}}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Explore Features</h2>
        <div className="feature-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.path}
                to={feature.path}
                className="feature-card rounded-xl p-6 hover-lift group"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="stats-grid grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="stats-card rounded-xl p-6 text-center">
            <div className="text-3xl font-bold mb-2">150+</div>
            <div className="text-sm opacity-90">Players Tracked</div>
          </div>
          <div className="stats-card rounded-xl p-6 text-center">
            <div className="text-3xl font-bold mb-2">50K+</div>
            <div className="text-sm opacity-90">Simulations Run</div>
          </div>
          <div className="stats-card rounded-xl p-6 text-center">
            <div className="text-3xl font-bold mb-2">25+</div>
            <div className="text-sm opacity-90">Countries Covered</div>
          </div>
          <div className="stats-card rounded-xl p-6 text-center">
            <div className="text-3xl font-bold mb-2">1M+</div>
            <div className="text-sm opacity-90">Fan Interactions</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// What If Simulator Component
const WhatIfSimulator = () => {
  const [scenario, setScenario] = useState({
    match_id: 'match_1',
    changes: {
      batting_order: '',
      bowling_choice: '',
      dropped_catches: 0
    }
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE}/api/what-if-simulate`, scenario);
      setResult(response.data);
    } catch (error) {
      console.error('Error running simulation:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 pb-8 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          What If Scenario Simulator
        </h1>
        
        <div className="feature-card rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Create Your Scenario</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Batting Order Change
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., Move Kohli to #3"
                value={scenario.changes.batting_order}
                onChange={(e) => setScenario({
                  ...scenario,
                  changes: { ...scenario.changes, batting_order: e.target.value }
                })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bowling Choice
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                placeholder="e.g., Start with Bumrah instead of Shami"
                value={scenario.changes.bowling_choice}
                onChange={(e) => setScenario({
                  ...scenario,
                  changes: { ...scenario.changes, bowling_choice: e.target.value }
                })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Dropped Catches
              </label>
              <input
                type="number"
                min="0"
                max="5"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={scenario.changes.dropped_catches}
                onChange={(e) => setScenario({
                  ...scenario,
                  changes: { ...scenario.changes, dropped_catches: parseInt(e.target.value) || 0 }
                })}
              />
            </div>
            
            <button
              onClick={runSimulation}
              disabled={loading}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-green-600 hover:to-blue-600 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Running Simulation...' : 'Run What If Simulation'}
            </button>
          </div>
        </div>
        
        {result && (
          <div className="feature-card rounded-xl p-8 fade-in">
            <h2 className="text-2xl font-semibold mb-6">Simulation Results</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Original Result</h3>
                <p className="text-lg">{result.original_result}</p>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Predicted Result</h3>
                <p className="text-lg text-green-700">{result.predicted_result}</p>
              </div>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Confidence Level</h3>
              <div className="flex items-center space-x-4">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${result.confidence * 100}%` }}
                  ></div>
                </div>
                <span className="text-blue-700 font-semibold">
                  {Math.round(result.confidence * 100)}%
                </span>
              </div>
            </div>
            
            <div className="bg-yellow-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-2">Win Probabilities</h3>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span>India Win:</span>
                  <span className="font-semibold">{Math.round(result.probability_chart.india_win * 100)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Pakistan Win:</span>
                  <span className="font-semibold">{Math.round(result.probability_chart.pakistan_win * 100)}%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Tie:</span>
                  <span className="font-semibold">{Math.round(result.probability_chart.tie * 100)}%</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Player Hub Component
const PlayerHub = () => {
  const [underratedPlayers, setUnderratedPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUnderratedPlayers();
  }, []);

  const fetchUnderratedPlayers = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/underrated-players`);
      setUnderratedPlayers(response.data.underrated_players);
    } catch (error) {
      console.error('Error fetching underrated players:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-20 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          Player Hub
        </h1>
        
        <div className="feature-card rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6">Rising Stars Predictor</h2>
          <p className="text-gray-600 mb-6">
            Discover underrated players who are likely to make it big in international cricket.
          </p>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="loading-spinner"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {underratedPlayers.map((player) => (
                <div key={player.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{player.name}</h3>
                      <p className="text-gray-600">{player.country} • {player.league}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{player.future_star_index}</div>
                      <div className="text-sm text-gray-500">Future Star Index</div>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Strike Rate:</span>
                      <span className="font-semibold">{player.key_stats.strike_rate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Consistency:</span>
                      <span className="font-semibold">{player.key_stats.consistency}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Pressure Performance:</span>
                      <span className="font-semibold">{player.key_stats.pressure_performance}%</span>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded-lg p-3">
                    <h4 className="font-semibold text-blue-800 mb-1">AI Prediction</h4>
                    <p className="text-blue-700 text-sm">{player.prediction}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Simple placeholder components for other features
const SentimentDashboard = () => (
  <div className="pt-20 pb-8 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
        Live Fan Sentiment Dashboard
      </h1>
      <div className="feature-card rounded-xl p-8 text-center">
        <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold mb-4">Real-time Fan Emotions</h2>
        <p className="text-gray-600 mb-6">
          Track live fan sentiment during matches across social media platforms.
        </p>
        <div className="bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 px-6 rounded-lg inline-block">
          Coming Soon - Live Sentiment Analysis
        </div>
      </div>
    </div>
  </div>
);

const SkillsCoach = () => (
  <div className="pt-20 pb-8 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
        AI Skills Coach
      </h1>
      <div className="feature-card rounded-xl p-8 text-center">
        <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold mb-4">Improve Your Cricket Skills</h2>
        <p className="text-gray-600 mb-6">
          Upload practice videos and get AI-powered feedback on your technique.
        </p>
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-6 rounded-lg inline-block">
          Coming Soon - Video Analysis
        </div>
      </div>
    </div>
  </div>
);

const Commentary = () => (
  <div className="pt-20 pb-8 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
        Interactive Fan Commentary
      </h1>
      <div className="feature-card rounded-xl p-8 text-center">
        <MessageCircle className="w-16 h-16 text-blue-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold mb-4">Become a Commentator</h2>
        <p className="text-gray-600 mb-6">
          Share your thoughts and build a following with your commentary skills.
        </p>
        <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-lg inline-block">
          Coming Soon - Fan Commentary Platform
        </div>
      </div>
    </div>
  </div>
);

const PlayerStocks = () => (
  <div className="pt-20 pb-8 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
        Cricket Player Stock Market
      </h1>
      <div className="feature-card rounded-xl p-8 text-center">
        <DollarSign className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold mb-4">Trade Players Like Stocks</h2>
        <p className="text-gray-600 mb-6">
          Buy and sell cricket players based on their performance using virtual coins.
        </p>
        <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white py-3 px-6 rounded-lg inline-block">
          Coming Soon - Virtual Trading Platform
        </div>
      </div>
    </div>
  </div>
);

const HistoryExplorer = () => (
  <div className="pt-20 pb-8 px-4">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
        Historic Moments Explorer
      </h1>
      <div className="feature-card rounded-xl p-8 text-center">
        <Search className="w-16 h-16 text-purple-500 mx-auto mb-4" />
        <h2 className="text-2xl font-semibold mb-4">Explore Cricket History</h2>
        <p className="text-gray-600 mb-6">
          Search through cricket's greatest moments with AI-powered natural language queries.
        </p>
        <div className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-3 px-6 rounded-lg inline-block">
          Coming Soon - Smart History Search
        </div>
      </div>
    </div>
  </div>
);

// Main App Component
const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <Router>
      <div className="app-container min-h-screen">
        <Navigation 
          currentPath={window.location.pathname} 
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/what-if" element={<WhatIfSimulator />} />
          <Route path="/players" element={<PlayerHub />} />
          <Route path="/sentiment" element={<SentimentDashboard />} />
          <Route path="/coach" element={<SkillsCoach />} />
          <Route path="/commentary" element={<Commentary />} />
          <Route path="/stocks" element={<PlayerStocks />} />
          <Route path="/history" element={<HistoryExplorer />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;