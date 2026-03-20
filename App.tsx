
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import GuardianTab from './components/GuardianTab';
import ChatTab from './components/ChatTab';
import TimerTab from './components/TimerTab';
import { Tab } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.GUARDIAN);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.GUARDIAN:
        return <GuardianTab />;
      case Tab.CHAT:
        return <ChatTab />;
      case Tab.TIMER:
        return <TimerTab />;
      default:
        return <GuardianTab />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 bg-gray-50 overflow-y-auto relative">
        <div className="p-4 md:p-8 max-w-6xl mx-auto h-full">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
