import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import DiseasePrediction from './pages/DiseasePrediction';
import BMICalculator from './pages/BMICalculator';
import ReportAnalysis from './pages/ReportAnalysis';
import Reminders from './pages/Reminders';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/disease-prediction" element={<DiseasePrediction />} />
        <Route path="/bmi-calculator" element={<BMICalculator />} />
        <Route path="/report-analysis" element={<ReportAnalysis />} />
        <Route path="/reminders" element={<Reminders />} />
      </Routes>
    </Layout>
  );
}

export default App;
