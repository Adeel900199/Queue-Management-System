import React, { useState } from 'react';
import { QueueProvider } from './context/QueueContext';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Kiosk } from './pages/Kiosk';
import { DisplayScreen } from './pages/DisplayScreen';
import { StaffPanel } from './pages/StaffPanel';
import { AdminDashboard } from './pages/AdminDashboard';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const renderView = () => {
    switch(currentView) {
      case 'home': return <Home setView={setCurrentView} />;
      case 'kiosk': return <Kiosk />;
      case 'display': return <DisplayScreen />;
      case 'staff': return <StaffPanel />;
      case 'admin': return <AdminDashboard />;
      default: return <Home setView={setCurrentView} />;
    }
  };

  return (
    <QueueProvider>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar currentView={currentView} setView={setCurrentView} />
        <main className="flex-grow">
          {renderView()}
        </main>
      </div>
    </QueueProvider>
  );
}

export default App;