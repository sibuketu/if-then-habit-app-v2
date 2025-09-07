import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SidebarNavigation } from './src/components/SidebarNavigation';
import { SpeedrunModule } from './src/components/SpeedrunModule';
import { DiaryModule } from './src/components/DiaryModule';
import { ResultsModule } from './src/components/ResultsModule';

type ActiveModule = 'speedrun' | 'diary' | 'results';

export default function App() {
  const [activeModule, setActiveModule] = useState<ActiveModule>('speedrun');

  const handleModuleChange = (module: ActiveModule) => {
    setActiveModule(module);
  };

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'speedrun':
        return <SpeedrunModule />;
      case 'diary':
        return <DiaryModule />;
      case 'results':
        return <ResultsModule />;
      default:
        return <SpeedrunModule />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor="#0a0a0a" />
      
      {/* Sidebar Navigation */}
      <SidebarNavigation
        activeModule={activeModule}
        onModuleChange={handleModuleChange}
      />
      
      {/* Main Content */}
      <View style={styles.mainContent}>
        {renderActiveModule()}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    marginLeft: 80, // サイドバーの幅分だけマージンを追加
  },
});