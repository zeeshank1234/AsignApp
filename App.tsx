import React, { useState } from 'react';
import { Screen } from './types';
import { USER_DATA } from './constants';
import { ThemeToggle } from './components/ThemeToggle';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { AboutScreen } from './screens/AboutScreen';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.WELCOME);

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.WELCOME:
        return <WelcomeScreen onStart={() => setCurrentScreen(Screen.PROFILE)} />;
      case Screen.PROFILE:
        return (
          <ProfileScreen 
            user={USER_DATA} 
            onNavigateToAbout={() => setCurrentScreen(Screen.ABOUT)} 
          />
        );
      case Screen.ABOUT:
        return (
          <AboutScreen 
            user={USER_DATA} 
            onBack={() => setCurrentScreen(Screen.PROFILE)} 
          />
        );
      default:
        return <WelcomeScreen onStart={() => setCurrentScreen(Screen.PROFILE)} />;
    }
  };

  return (
    <>
      <main className="w-full min-h-screen transition-colors duration-300 relative">
        {renderScreen()}
        
        {/* Floating Theme Toggle (visible on all screens) */}
        <div className="fixed top-4 right-4 z-[100]">
          <ThemeToggle />
        </div>
      </main>
    </>
  );
};

export default App;