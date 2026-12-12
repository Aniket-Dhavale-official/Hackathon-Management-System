import { Routes, Route } from 'react-router-dom';
import JudgeDashboard from '../components/JudgeDashboard';

const JudgeRoutes = () => {
  return (
    <Routes>
      <Route path="/judge/" element={<JudgeDashboard />} />
    </Routes>
  );
};

export default JudgeRoutes; 