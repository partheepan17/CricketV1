import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, Activity, ShoppingCart, Wallet } from 'lucide-react';

const API_BASE = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

const PlayerStocks = () => {
  const [stockData, setStockData] = useState(null);
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [tradeModal, setTradeModal] = useState(false);
  const [tradeData, setTradeData] = useState({ action: 'buy', quantity: 1, player: '' });

  useEffect(() => {
    fetchStockData();
    fetchPortfolio();
  }, []);

  const fetchStockData = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/player-stocks`);
      setStockData(response.data);
    } catch (error) {
      console.error('Error fetching stock data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPortfolio = async () => {
    try {
      const response = await axios.get(`${API_BASE}/api/my-portfolio`);
      setPortfolio(response.data);
    } catch (error) {
      console.error('Error fetching portfolio:', error);
    }
  };

  const handleTrade = async () => {
    try {
      const response = await axios.post(`${API_BASE}/api/trade-player`, {
        ...tradeData,
        price: selectedPlayer?.price || 1500
      });
      
      if (response.data.success) {
        alert(`Trade successful! ${response.data.message}`);
        setTradeModal(false);
        fetchStockData();
        fetchPortfolio();
      }
    } catch (error) {
      console.error('Error executing trade:', error);
      alert('Trade failed. Please try again.');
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
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center fade-in">
          Cricket Player Stock Market
        </h1>
        
        {/* Market Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Market Cap</p>
                <p className="text-2xl font-bold text-green-600">{stockData.market_summary.market_cap}</p>
              </div>
              <DollarSign className="w-8 h-8 text-green-500" />
            </div>
          </div>
          
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Volume</p>
                <p className="text-2xl font-bold text-blue-600">{stockData.market_summary.total_volume.toLocaleString()}</p>
              </div>
              <Activity className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          
          <div className="feature-card rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Traders</p>
                <p className="text-2xl font-bold text-purple-600">{stockData.market_summary.active_traders.toLocaleString()}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          
          {portfolio && (
            <div className="feature-card rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">My Portfolio</p>
                  <p className="text-2xl font-bold text-orange-600">₹{portfolio.total_value.toLocaleString()}</p>
                </div>
                <Wallet className="w-8 h-8 text-orange-500" />
              </div>
            </div>
          )}
        </div>

        {/* Top Gainers and Losers */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="feature-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 text-green-500 mr-2" />
              Top Gainers
            </h3>
            <div className="space-y-4">
              {stockData.top_gainers.map((player, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-semibold">{player.name}</p>
                    <p className="text-sm text-gray-600">₹{player.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-semibold">+{player.change}%</p>
                    <p className="text-xs text-gray-500">{player.volume} vol</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="feature-card rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <TrendingDown className="w-5 h-5 text-red-500 mr-2" />
              Top Losers
            </h3>
            <div className="space-y-4">
              {stockData.top_losers.map((player, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-semibold">{player.name}</p>
                    <p className="text-sm text-gray-600">₹{player.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-red-600 font-semibold">{player.change}%</p>
                    <p className="text-xs text-gray-500">{player.volume} vol</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* All Players Market */}
        <div className="feature-card rounded-xl p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Player Market</h3>
          <div className="grid gap-4">
            {stockData.all_players.map((player, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                    {player.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-semibold">{player.name}</p>
                    <p className="text-sm text-gray-600">Market Cap: {player.market_cap}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <p className="text-lg font-bold">₹{player.price}</p>
                    <p className={`text-sm font-semibold ${
                      player.change > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {player.change > 0 ? '+' : ''}{player.change}%
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Volume</p>
                    <p className="font-semibold">{player.volume.toLocaleString()}</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedPlayer(player);
                      setTradeData({ ...tradeData, player: player.name });
                      setTradeModal(true);
                    }}
                    className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition-all duration-300"
                  >
                    Trade
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Section */}
        {portfolio && (
          <div className="feature-card rounded-xl p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4">My Portfolio</h3>
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-green-600">₹{portfolio.total_value.toLocaleString()}</p>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-gray-600">Available Balance</p>
                <p className="text-2xl font-bold text-blue-600">₹{portfolio.available_balance.toLocaleString()}</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <p className="text-sm text-gray-600">Total Return</p>
                <p className="text-2xl font-bold text-purple-600">{portfolio.total_return}%</p>
              </div>
            </div>
            
            <h4 className="font-semibold mb-3">Holdings</h4>
            <div className="space-y-3">
              {portfolio.holdings.map((holding, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-semibold">{holding.player}</p>
                    <p className="text-sm text-gray-600">{holding.shares} shares @ ₹{holding.avg_price}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">₹{holding.current_price}</p>
                    <p className={`text-sm font-semibold ${
                      holding.pl > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {holding.pl > 0 ? '+' : ''}₹{holding.pl}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trade Modal */}
        {tradeModal && selectedPlayer && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
              <h3 className="text-xl font-semibold mb-4">Trade {selectedPlayer.name}</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Action</label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    value={tradeData.action}
                    onChange={(e) => setTradeData({ ...tradeData, action: e.target.value })}
                  >
                    <option value="buy">Buy</option>
                    <option value="sell">Sell</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="1"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    value={tradeData.quantity}
                    onChange={(e) => setTradeData({ ...tradeData, quantity: parseInt(e.target.value) })}
                  />
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Price per share:</span>
                    <span className="font-semibold">₹{selectedPlayer.price}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Total amount:</span>
                    <span className="font-bold text-lg">₹{(selectedPlayer.price * tradeData.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => setTradeModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTrade}
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600"
                >
                  Execute Trade
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerStocks;