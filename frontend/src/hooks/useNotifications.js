import { useState, useEffect } from 'react';

// Custom hook for push notifications
const useNotifications = () => {
  const [permission, setPermission] = useState(Notification.permission);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported('Notification' in window && 'serviceWorker' in navigator);
  }, []);

  const requestPermission = async () => {
    if (!isSupported) return false;
    
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result === 'granted';
    } catch (error) {
      console.error('Error requesting notification permission:', error);
      return false;
    }
  };

  const showNotification = (title, options = {}) => {
    if (permission !== 'granted') return;

    const defaultOptions = {
      icon: '/cricket-icon-192.png',
      badge: '/cricket-icon-192.png',
      vibrate: [200, 100, 200],
      tag: 'cricketverse-notification',
      ...options
    };

    if ('serviceWorker' in navigator && 'PushManager' in window) {
      // Use service worker for better notification handling
      navigator.serviceWorker.ready.then((registration) => {
        registration.showNotification(title, defaultOptions);
      });
    } else {
      // Fallback to regular notification
      new Notification(title, defaultOptions);
    }
  };

  const showMatchUpdate = (matchData) => {
    showNotification('Cricket Match Update', {
      body: `${matchData.team1} vs ${matchData.team2} - Live Score Update!`,
      data: { matchId: matchData.id, type: 'match_update' }
    });
  };

  const showSentimentAlert = (sentimentData) => {
    if (sentimentData.overall_sentiment.positive > 0.8) {
      showNotification('Fan Excitement Peak!', {
        body: `Fans are going wild! ${Math.round(sentimentData.overall_sentiment.positive * 100)}% positive sentiment`,
        data: { type: 'sentiment_peak' }
      });
    }
  };

  const showStockAlert = (playerName, priceChange) => {
    if (Math.abs(priceChange) > 5) {
      showNotification('Stock Alert!', {
        body: `${playerName} stock ${priceChange > 0 ? 'up' : 'down'} ${Math.abs(priceChange)}%`,
        data: { type: 'stock_alert', player: playerName }
      });
    }
  };

  return {
    permission,
    isSupported,
    requestPermission,
    showNotification,
    showMatchUpdate,
    showSentimentAlert,
    showStockAlert
  };
};

export default useNotifications;