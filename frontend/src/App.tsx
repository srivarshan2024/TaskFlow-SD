import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { TaskList } from './pages/TaskList';
import { CreateTask } from './pages/CreateTask';
import { EditTask } from './pages/EditTask';
import { ActivityLog } from './pages/ActivityLog';

export const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
        <Navigation />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/tasks" element={<TaskList />} />
            <Route path="/tasks/new" element={<CreateTask />} />
            <Route path="/tasks/edit/:id" element={<EditTask />} />
            <Route path="/logs" element={<ActivityLog />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
