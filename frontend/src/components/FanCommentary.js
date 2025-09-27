import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { MessageCircle, ThumbsUp, ThumbsDown, Send, Hash, Star, Award, Clock } from 'lucide-react';

const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const FanCommentary = () => {
  const [comments, setComments] = useState([]);
  const [trendingTopics, setTrendingTopics] = useState([]);
  const [liveStats, setLiveStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [selectedMatch, setSelectedMatch] = useState('match_1');

  useEffect(() => {
    fetchCommentary();
    // Set up real-time updates
    const interval = setInterval(fetchCommentary, 15000);
    return () => clearInterval(interval);
  }, [selectedMatch]);

  const fetchCommentary = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/fan-commentary/${selectedMatch}`);
      setComments(response.data.comments);
      setTrendingTopics(response.data.trending_topics);
      setLiveStats(response.data.live_stats);
    } catch (error) {
      console.error('Error fetching commentary:', error);
    } finally {
      setLoading(false);
    }
  };

  const postComment = async () => {
    if (!newComment.trim()) return;
    
    try {
      const response = await axios.post(`${API_BASE}/api/fan-commentary`, {
        text: newComment,
        user: 'CricketFan_2024',
        match_id: selectedMatch
      });
      
      if (response.data.success) {
        setNewComment('');
        fetchCommentary(); // Refresh comments
        alert('Comment posted successfully!');
      }
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  const handleVote = async (commentId, voteType) => {
    try {
      await axios.post(`${API_BASE}/api/vote-comment`, {
        comment_id: commentId,
        vote_type: voteType
      });
      fetchCommentary(); // Refresh to show updated votes
    } catch (error) {
      console.error('Error voting:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          Interactive Fan Commentary
        </h1>
        
        {/* Live Stats */}
        {liveStats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Comments</p>
                  <p className="text-2xl font-bold text-blue-600">{liveStats.total_comments.toLocaleString()}</p>
                </div>
                <MessageCircle className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Comments/Min</p>
                  <p className="text-2xl font-bold text-green-600">{liveStats.comments_per_minute}</p>
                </div>
                <Clock className="w-8 h-8 text-green-500" />
              </div>
            </div>
            
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Active Now</p>
                  <p className="text-2xl font-bold text-purple-600">LIVE</p>
                </div>
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Commentary Feed */}
          <div className="lg:col-span-2">
            {/* Post New Comment */}
            <div className="feature-card rounded-xl p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4">Share Your Commentary</h3>
              <div className="flex space-x-3">
                <textarea
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  rows="3"
                  placeholder="What's your take on this match? Share your thoughts..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  maxLength={280}
                />
                <button
                  onClick={postComment}
                  disabled={!newComment.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs text-gray-500">
                  {newComment.length}/280 characters
                </span>
                <span className="text-xs text-gray-500">
                  Your comment will appear live to all fans
                </span>
              </div>
            </div>

            {/* Comments Feed */}
            <div className="space-y-4">
              {comments.map((comment) => (
                <div key={comment.id} className="feature-card rounded-xl p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-lg">
                      {comment.avatar}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="font-semibold">{comment.user}</span>
                        <span className="text-sm bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
                          {comment.user_level}
                        </span>
                        <div className="flex space-x-1">
                          {comment.badges.map((badge, i) => (
                            <span key={i} className="text-lg">{badge}</span>
                          ))}
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(comment.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      
                      <p className="text-gray-800 mb-3 leading-relaxed">{comment.text}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <button
                            onClick={() => handleVote(comment.id, 'upvote')}
                            className="flex items-center space-x-2 text-green-600 hover:bg-green-50 px-3 py-1 rounded-lg transition-colors"
                          >
                            <ThumbsUp className="w-4 h-4" />
                            <span className="text-sm font-semibold">{comment.upvotes}</span>
                          </button>
                          
                          <button
                            onClick={() => handleVote(comment.id, 'downvote')}
                            className="flex items-center space-x-2 text-red-600 hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
                          >
                            <ThumbsDown className="w-4 h-4" />
                            <span className="text-sm font-semibold">{comment.downvotes}</span>
                          </button>
                          
                          <span className="text-sm text-gray-500">
                            {comment.replies} replies
                          </span>
                        </div>
                        
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          comment.language === 'hi' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
                        }`}>
                          {comment.language === 'hi' ? 'हिन्दी' : 'English'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trending Topics */}
            <div className="feature-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Hash className="w-5 h-5 text-blue-500 mr-2" />
                Trending Now
              </h3>
              <div className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors cursor-pointer">
                    <span className="font-medium text-blue-700">{topic.topic}</span>
                    <span className="text-sm text-blue-600">{topic.mentions.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Commentators */}
            {liveStats && (
              <div className="feature-card rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Star className="w-5 h-5 text-yellow-500 mr-2" />
                  Top Commentators
                </h3>
                <div className="space-y-4">
                  {liveStats.top_commentators.map((commentator, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                          #{index + 1}
                        </div>
                        <div>
                          <p className="font-semibold text-sm">{commentator.user}</p>
                          <p className="text-xs text-gray-600">{commentator.comments_today} comments</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center text-yellow-600">
                          <ThumbsUp className="w-3 h-3 mr-1" />
                          <span className="text-sm font-semibold">{commentator.upvotes}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Commentary Guidelines */}
            <div className="feature-card rounded-xl p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Award className="w-5 h-5 text-green-500 mr-2" />
                Commentary Guidelines
              </h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p>Be respectful and constructive</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p>Share genuine cricket insights</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p>Support your favorite teams positively</p>
                </div>
                <div className="flex items-start space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <p>Use multiple languages welcome</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FanCommentary;