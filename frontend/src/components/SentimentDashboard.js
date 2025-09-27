import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import { Heart, TrendingUp, Users, MessageSquare, Hash, MapPin, Clock } from 'lucide-react';

const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const COLORS = {
  positive: '#22c55e',
  negative: '#ef4444', 
  neutral: '#6b7280'
};

const SentimentDashboard = () => {
  const [sentimentData, setSentimentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState('match_1');

  useEffect(() => {
    fetchSentimentData();
    // Set up real-time updates
    const interval = setInterval(fetchSentimentData, 10000); // Update every 10 seconds
    return () => clearInterval(interval);
  }, [selectedMatch]);

  const fetchSentimentData = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/live-sentiment/${selectedMatch}`);
      setSentimentData(response.data);
    } catch (error) {
      console.error('Error fetching sentiment data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  const pieData = [
    { name: 'Positive', value: Math.round(sentimentData.overall_sentiment.positive * 100), color: COLORS.positive },
    { name: 'Negative', value: Math.round(sentimentData.overall_sentiment.negative * 100), color: COLORS.negative },
    { name: 'Neutral', value: Math.round(sentimentData.overall_sentiment.neutral * 100), color: COLORS.neutral }
  ];

  return (
    <div className="pt-20 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          Live Fan Sentiment Dashboard
        </h1>
        
        {/* Real-time Status */}
        <div className="feature-card rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-lg font-semibold">LIVE - Match Sentiment</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              <span>Updates every 10 seconds</span>
            </div>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Fan Activity</p>
                <p className="text-2xl font-bold text-blue-600">
                  {sentimentData.fan_activity.tweets_per_minute}
                </p>
                <p className="text-xs text-gray-500">tweets/min</p>
              </div>
              <MessageSquare className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Mentions</p>
                <p className="text-2xl font-bold text-green-600">
                  {(sentimentData.fan_activity.total_mentions / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-gray-500">across platforms</p>
              </div>
              <Hash className="w-8 h-8 text-green-500" />
            </div>
          </div>
          
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Most Active City</p>
                <p className="text-2xl font-bold text-purple-600">
                  {sentimentData.geo_buzz.most_active_city}
                </p>
                <p className="text-xs text-gray-500">leading buzz</p>
              </div>
              <MapPin className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Positive Sentiment</p>
                <p className="text-2xl font-bold text-green-600">
                  {Math.round(sentimentData.overall_sentiment.positive * 100)}%
                </p>
                <p className="text-xs text-gray-500">overall mood</p>
              </div>
              <Heart className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Sentiment Timeline */}
          <div className="feature-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Sentiment Timeline</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sentimentData.sentiment_timeline}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="positive" stroke={COLORS.positive} strokeWidth={3} />
                <Line type="monotone" dataKey="negative" stroke={COLORS.negative} strokeWidth={3} />
                <Line type="monotone" dataKey="neutral" stroke={COLORS.neutral} strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Overall Sentiment Distribution */}
          <div className="feature-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Overall Sentiment</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trending Emotions */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="feature-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Trending Emotions</h3>
            <div className="space-y-4">
              {sentimentData.trending_emotions.map((emotion, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="font-medium capitalize">{emotion.emotion}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-24 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${emotion.percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-semibold">{emotion.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Hashtags */}
          <div className="feature-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">Trending Hashtags</h3>
            <div className="space-y-4">
              {sentimentData.fan_activity.top_hashtags.map((hashtag, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="font-medium text-blue-600">{hashtag.tag}</span>
                  <span className="text-sm text-gray-600">{hashtag.count.toLocaleString()} mentions</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Comments Feed */}
        <div className="feature-card rounded-xl p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Live Fan Comments</h3>
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {sentimentData.live_comments.map((comment, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                  {comment.user.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{comment.user}</span>
                    <span className="text-xs text-gray-500">{comment.timestamp}</span>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      comment.sentiment === 'positive' ? 'bg-green-100 text-green-600' :
                      comment.sentiment === 'negative' ? 'bg-red-100 text-red-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {comment.sentiment}
                    </span>
                  </div>
                  <p className="text-sm">{comment.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Geographic Distribution */}
        <div className="feature-card rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Geographic Activity</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">Top Cities by Activity</h4>
              <div className="space-y-3">
                {sentimentData.geo_buzz.city_activity.map((city, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="font-medium">{city.city}</span>
                    <span className="text-sm text-gray-600">{city.mentions.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-medium mb-3">Country Sentiment Scores</h4>
              <div className="space-y-3">
                {Object.entries(sentimentData.geo_buzz.country_sentiment).map(([country, sentiment]) => (
                  <div key={country} className="flex items-center justify-between">
                    <span className="font-medium">{country}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${sentiment * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-semibold">{Math.round(sentiment * 100)}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentDashboard;