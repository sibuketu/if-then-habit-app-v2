import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomeScreen from './components/screens/HomeScreen';
import HabitsScreen from './components/screens/HabitsScreen';
import RecordsScreen from './components/screens/RecordsScreen';
import TimeAttackScreen from './components/screens/TimeAttackScreen';
import DiaryScreen from './components/screens/DiaryScreen';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/habits" element={<HabitsScreen />} />
        <Route path="/records" element={<RecordsScreen />} />
        <Route path="/timeattack" element={<TimeAttackScreen />} />
        <Route path="/diary" element={<DiaryScreen />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;