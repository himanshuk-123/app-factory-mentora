import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { DashboardScreen } from './screens/DashboardScreen';
import { ClientDetailScreen } from './screens/ClientDetailScreen';
import { MicroLearningScreen } from './screens/MicroLearningScreen';
import { ScheduleBookingScreen } from './screens/ScheduleBookingScreen';
import { BillingTiersScreen } from './screens/BillingTiersScreen';

export const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<string>('screen_dashboard');

  const navItems = [
    { id: 'screen_dashboard', label: "Coach Command Center" },
    { id: 'screen_client_detail', label: "Client Management & History" },
    { id: 'screen_micro_learning', label: "Learning Content Hub" },
    { id: 'screen_schedule_booking', label: "Calendar & Bookings Screen" },
    { id: 'screen_billing_tiers', label: "Billing & Revenue Dashboard" }
  ];

  const screensMap: Record<string, React.ReactNode> = {
    'screen_dashboard': <DashboardScreen />,
  'screen_client_detail': <ClientDetailScreen />,
  'screen_micro_learning': <MicroLearningScreen />,
  'screen_schedule_booking': <ScheduleBookingScreen />,
  'screen_billing_tiers': <BillingTiersScreen />
  };

  return (
    <div className="app-container">
      <Header
        appName="Mentora"
        tagline="AI Generated React Application"
      />

      <Navigation
        items={navItems}
        activeId={activeScreen}
        onSelect={(id) => setActiveScreen(id)}
      />

      <main>
        {screensMap[activeScreen] || <div>Screen not found.</div>}
      </main>

      <footer className="footer">
        <p>AI App Factory Generated Project • Mentora • React + TypeScript + Vite</p>
      </footer>
    </div>
  );
};

export default App;
