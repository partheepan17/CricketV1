import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, Bell, BellOff, Download, Smartphone } from 'lucide-react';
import useNotifications from '../hooks/useNotifications';

const EnhancedLayout = ({ children }) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const { permission, isSupported, requestPermission, showNotification } = useNotifications();

  useEffect(() => {
    // Online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // PWA install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowInstallBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Register service worker
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered:', registration);
        })
        .catch((error) => {
          console.log('SW registration failed:', error);
        });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!installPrompt) return;
    
    const result = await installPrompt.prompt();
    console.log('Install result:', result);
    setInstallPrompt(null);
    setShowInstallBanner(false);
  };

  const handleNotificationToggle = async () => {
    if (permission === 'granted') {
      showNotification('Notifications Enabled', {
        body: 'You\'ll receive updates about matches, sentiment peaks, and stock alerts!'
      });
    } else {
      const granted = await requestPermission();
      if (granted) {
        showNotification('Welcome to CricketVerse!', {
          body: 'Notifications enabled. Stay updated with live cricket action!'
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Connection Status Bar */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isOnline ? 'bg-green-500' : 'bg-red-500'
      } text-white text-center py-1 text-sm`}>
        <div className=\"flex items-center justify-center space-x-2\">
          {isOnline ? <Wifi className=\"w-4 h-4\" /> : <WifiOff className=\"w-4 h-4\" />}
          <span>{isOnline ? 'Connected' : 'Offline - Using cached data'}</span>
        </div>
      </div>

      {/* PWA Install Banner */}
      {showInstallBanner && (
        <div className=\"fixed top-8 left-4 right-4 z-40 bg-blue-600 text-white rounded-lg p-4 shadow-lg animate-slide-down\">
          <div className=\"flex items-center justify-between\">
            <div className=\"flex items-center space-x-3\">
              <Smartphone className=\"w-6 h-6\" />
              <div>
                <p className=\"font-semibold\">Install CricketVerse</p>
                <p className=\"text-sm opacity-90\">Get the full app experience</p>
              </div>
            </div>
            <div className=\"flex space-x-2\">
              <button
                onClick={handleInstallApp}
                className=\"bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors\"
              >
                Install
              </button>
              <button
                onClick={() => setShowInstallBanner(false)}
                className=\"text-white hover:text-gray-200 px-2\"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Buttons */}
      <div className=\"fixed bottom-6 right-6 z-40 space-y-3\">
        {/* Notification Toggle */}
        {isSupported && (
          <button
            onClick={handleNotificationToggle}
            className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center ${
              permission === 'granted' 
                ? 'bg-green-500 hover:bg-green-600' 
                : 'bg-gray-500 hover:bg-gray-600'
            } text-white`}
            title={permission === 'granted' ? 'Notifications enabled' : 'Enable notifications'}
          >
            {permission === 'granted' ? <Bell className=\"w-6 h-6\" /> : <BellOff className=\"w-6 h-6\" />}
          </button>
        )}

        {/* Install App Button */}
        {installPrompt && (
          <button
            onClick={handleInstallApp}
            className=\"w-14 h-14 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center\"
            title=\"Install CricketVerse App\"
          >
            <Download className=\"w-6 h-6\" />
          </button>
        )}
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${isOnline ? 'pt-8' : 'pt-8'}`}>
        {children}
      </div>

      {/* Loading Overlay for Better UX */}
      <div id=\"loading-overlay\" className=\"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 hidden\">
        <div className=\"bg-white rounded-xl p-8 text-center\">
          <div className=\"loading-spinner mx-auto mb-4\"></div>
          <p className=\"text-gray-600\">Loading cricket data...</p>
        </div>
      </div>

      {/* Toast Notifications Container */}
      <div id=\"toast-container\" className=\"fixed top-20 right-4 z-50 space-y-2\">
        {/* Toast notifications will be injected here */}
      </div>
    </div>
  );
};

export default EnhancedLayout;