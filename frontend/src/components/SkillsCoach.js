import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Target, TrendingUp, Award, Upload, Play, BarChart3, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const SkillsCoach = () => {
  const [analysisResult, setAnalysisResult] = useState(null);
  const [userProgress, setUserProgress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [skillType, setSkillType] = useState('batting');
  const [uploadProgress, setUploadProgress] = useState(0);

  useEffect(() => {
    fetchUserProgress();
  }, []);

  const fetchUserProgress = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/my-progress`);
      setUserProgress(response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const simulateVideoUpload = () => {
    setLoading(true);
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          analyzeSkills();
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const analyzeSkills = async () => {
    try {
      const response = await axios.post(`${API_BASE}/api/analyze-skills`, {
        skill_type: skillType,
        video_data: 'mock_video_data'
      });
      setAnalysisResult(response.data);
      fetchUserProgress(); // Refresh progress
    } catch (error) {
      console.error('Error analyzing skills:', error);
    } finally {
      setLoading(false);
      setUploadProgress(0);
    }
  };

  // Prepare radar chart data
  const getRadarData = () => {
    if (!analysisResult) return [];
    
    return Object.entries(analysisResult.areas_analyzed).map(([key, value]) => ({
      skill: key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
      score: value.score,
      fullMark: 100
    }));
  };

  return (
    <div className="pt-20 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          AI Skills Coach
        </h1>
        
        {/* User Progress Overview */}
        {userProgress && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Current Level</p>
                  <p className="text-2xl font-bold text-blue-600">{userProgress.user_stats.current_level}</p>
                </div>
                <Trophy className="w-8 h-8 text-blue-500" />
              </div>
            </div>
            
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Sessions</p>
                  <p className="text-2xl font-bold text-green-600">{userProgress.user_stats.total_sessions}</p>
                </div>
                <Calendar className="w-8 h-8 text-green-500" />
              </div>
            </div>
            
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Improvement</p>
                  <p className="text-2xl font-bold text-purple-600">{userProgress.user_stats.overall_improvement}%</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-500" />
              </div>
            </div>
            
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Skill Points</p>
                  <p className="text-2xl font-bold text-orange-600">{userProgress.user_stats.skill_points}</p>
                </div>
                <Target className="w-8 h-8 text-orange-500" />
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Video Analysis Section */}
          <div className="lg:col-span-2">
            {/* Upload Section */}
            <div className="feature-card rounded-xl p-6 mb-6">
              <h3 className="text-xl font-semibold mb-4">Upload Practice Video</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Skill Type</label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={skillType}
                  onChange={(e) => setSkillType(e.target.value)}
                >
                  <option value="batting">Batting</option>
                  <option value="bowling">Bowling</option>
                </select>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                {loading ? (
                  <div className="space-y-4">
                    <div className="loading-spinner mx-auto"></div>
                    <p className="text-gray-600">Analyzing your {skillType} technique...</p>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-500">{uploadProgress}% complete</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-lg font-medium text-gray-900">Upload your practice video</p>
                      <p className="text-sm text-gray-600">MP4, MOV up to 100MB</p>
                    </div>
                    <button
                      onClick={simulateVideoUpload}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-300"
                    >
                      Choose File & Analyze
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Analysis Results */}
            {analysisResult && (
              <div className="space-y-6">
                {/* Overall Score */}
                <div className="feature-card rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">Analysis Results</h3>
                  <div className="flex items-center justify-center mb-6">
                    <div className="relative w-32 h-32">
                      <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                        <circle
                          cx="60" cy="60" r="54"
                          stroke="#e5e7eb" strokeWidth="12"
                          fill="transparent"
                        />
                        <circle
                          cx="60" cy="60" r="54"
                          stroke="#3b82f6" strokeWidth="12"
                          fill="transparent"
                          strokeDasharray={`${(analysisResult.overall_score / 100) * 339.292} 339.292`}
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600">{analysisResult.overall_score}</div>
                          <div className="text-sm text-gray-600">Overall Score</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-center mb-4">
                    <p className="text-lg font-semibold text-gray-800">
                      {analysisResult.session_summary.improvement_rate} improvement from last session!
                    </p>
                  </div>
                </div>

                {/* Skill Breakdown */}
                <div className="feature-card rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">Skill Breakdown</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    {/* Detailed Analysis */}
                    <div className="space-y-4">
                      {Object.entries(analysisResult.areas_analyzed).map(([key, value]) => (
                        <div key={key} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-semibold capitalize">
                              {key.replace('_', ' ')}
                            </span>
                            <span className="text-lg font-bold text-blue-600">{value.score}/100</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                              style={{ width: `${value.score}%` }}
                            ></div>
                          </div>
                          <p className="text-sm text-gray-600">{value.feedback}</p>
                          <p className="text-xs text-green-600 font-semibold mt-1">
                            {value.improvement}
                          </p>
                        </div>
                      ))}
                    </div>
                    
                    {/* Radar Chart */}
                    <div>
                      <ResponsiveContainer width="100%" height={300}>
                        <RadarChart data={getRadarData()}>
                          <PolarGrid />
                          <PolarAngleAxis dataKey="skill" tick={{ fontSize: 12 }} />
                          <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
                          <Radar
                            name="Score"
                            dataKey="score"
                            stroke="#3b82f6"
                            fill="#3b82f6"
                            fillOpacity={0.3}
                            strokeWidth={2}
                          />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* Pro Comparison */}
                <div className="feature-card rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">Pro Player Comparison</h3>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex items-center space-x-4 mb-3">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                        {analysisResult.comparison_with_pro.player.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-semibold text-blue-800">{analysisResult.comparison_with_pro.player}</p>
                        <p className="text-sm text-blue-600">{analysisResult.comparison_with_pro.similarity}% similarity</p>
                      </div>
                    </div>
                    <p className="text-sm text-blue-700 mb-2">
                      <strong>Strongest Match:</strong> {analysisResult.comparison_with_pro.strongest_match}
                    </p>
                    <p className="text-sm text-blue-700">
                      <strong>Key Difference:</strong> {analysisResult.comparison_with_pro.key_differences}
                    </p>
                  </div>
                </div>

                {/* Improvement Tips */}
                <div className="feature-card rounded-xl p-6">
                  <h3 className="text-xl font-semibold mb-4">Personalized Improvement Tips</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Focus Areas</h4>
                      <ul className="space-y-2">
                        {analysisResult.improvement_tips.map((tip, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                            <span className="text-sm text-gray-700">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold mb-3">Recommended Drills</h4>
                      <div className="space-y-3">
                        {analysisResult.drills_recommended?.map((drill, index) => (
                          <div key={index} className="p-3 bg-green-50 rounded-lg">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-medium text-green-800">{drill.name}</span>
                              <span className="text-sm text-green-600">{drill.duration}</span>
                            </div>
                            <p className="text-sm text-green-700">Focus: {drill.focus}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Timeline */}
            {userProgress && (
              <div className="feature-card rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4">Progress Timeline</h3>
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={userProgress.progress_timeline}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="overall_score" stroke="#3b82f6" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* Achievements */}
            {userProgress && (
              <div className="feature-card rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Award className="w-5 h-5 text-yellow-500 mr-2" />
                  Recent Achievements
                </h3>
                <div className="space-y-3">
                  {userProgress.achievements.map((achievement, index) => (
                    <div key={index} className="p-3 bg-yellow-50 rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-semibold text-yellow-800">{achievement.badge}</span>
                        <span className="text-xs text-yellow-600">{achievement.date}</span>
                      </div>
                      <p className="text-sm text-yellow-700">{achievement.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upcoming Goals */}
            {userProgress && (
              <div className="feature-card rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Target className="w-5 h-5 text-purple-500 mr-2" />
                  Upcoming Goals
                </h3>
                <div className="space-y-4">
                  {userProgress.upcoming_goals.map((goal, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium text-sm">{goal.goal}</span>
                        <span className="text-xs text-gray-500">{goal.target_date}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${goal.progress}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">{goal.progress}% complete</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsCoach;