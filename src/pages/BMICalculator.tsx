import { useState } from 'react';

interface BMIResult {
  value: number;
  category: string;
  color: string;
  suggestions: string[];
}

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [result, setResult] = useState<BMIResult | null>(null);

  const calculateBMI = () => {
    const heightValue = parseFloat(height);
    const weightValue = parseFloat(weight);

    if (!heightValue || !weightValue || heightValue <= 0 || weightValue <= 0) {
      alert('Please enter valid height and weight values');
      return;
    }

    let heightInMeters: number;
    if (unit === 'metric') {
      heightInMeters = heightValue / 100; // cm to meters
    } else {
      heightInMeters = heightValue * 0.3048; // feet to meters
    }

    const weightInKg = unit === 'metric' ? weightValue : weightValue * 0.453592; // pounds to kg
    const bmi = weightInKg / (heightInMeters * heightInMeters);

    let category: string;
    let color: string;
    let suggestions: string[];

    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'from-blue-500 to-blue-600';
      suggestions = [
        'Consider consulting a nutritionist for a healthy weight gain plan',
        'Focus on nutrient-dense foods and regular meals',
        'Include strength training exercises to build muscle mass',
        'Ensure adequate protein intake for healthy weight gain'
      ];
    } else if (bmi < 25) {
      category = 'Normal Weight';
      color = 'from-green-500 to-green-600';
      suggestions = [
        'Maintain your current healthy lifestyle',
        'Continue with balanced diet and regular exercise',
        'Keep monitoring your weight regularly',
        'Stay hydrated and get adequate sleep'
      ];
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'from-orange-500 to-orange-600';
      suggestions = [
        'Consider a balanced diet with portion control',
        'Increase physical activity gradually',
        'Focus on whole foods and reduce processed foods',
        'Consult with a healthcare provider for a personalized plan'
      ];
    } else {
      category = 'Obese';
      color = 'from-red-500 to-red-600';
      suggestions = [
        'Consult with a healthcare provider for a comprehensive weight management plan',
        'Focus on sustainable lifestyle changes, not quick fixes',
        'Consider a balanced diet with professional guidance',
        'Start with low-impact exercises and gradually increase intensity',
        'Monitor your progress regularly and stay motivated'
      ];
    }

    setResult({
      value: parseFloat(bmi.toFixed(1)),
      category,
      color,
      suggestions
    });
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6 lg:space-y-8">
      <div className="text-center space-y-3 sm:space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">BMI Calculator</h1>
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg px-4">
          Calculate your Body Mass Index and get personalized health suggestions
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
        {/* Unit Selection */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Unit System
          </label>
          <div className="flex gap-4">
            <button
              onClick={() => setUnit('metric')}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                unit === 'metric'
                  ? 'bg-brand-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Metric (cm, kg)
            </button>
            <button
              onClick={() => setUnit('imperial')}
              className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
                unit === 'imperial'
                  ? 'bg-brand-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Imperial (ft, lbs)
            </button>
          </div>
        </div>

        {/* Input Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Height {unit === 'metric' ? '(cm)' : '(feet)'}
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === 'metric' ? '175' : '5.8'}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Weight {unit === 'metric' ? '(kg)' : '(lbs)'}
            </label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === 'metric' ? '70' : '154'}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Calculate Button */}
        <button
          onClick={calculateBMI}
          className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-lg font-semibold hover:from-brand-700 hover:to-brand-800 transition-all shadow-lg hover:shadow-xl"
        >
          Calculate BMI
        </button>
      </div>

      {/* Result */}
      {result && (
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
          <h2 className="text-2xl font-bold text-gray-900">Your BMI Result</h2>
          
          <div className={`bg-gradient-to-br ${result.color} rounded-xl p-8 text-white text-center`}>
            <div className="text-6xl font-bold mb-2">{result.value}</div>
            <div className="text-2xl font-semibold">{result.category}</div>
          </div>

          {/* BMI Scale */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              BMI Scale
            </label>
            <div className="relative h-8 bg-gradient-to-r from-blue-500 via-green-500 via-orange-500 to-red-500 rounded-full">
              <div className="absolute inset-0 flex items-center justify-between px-2 text-xs font-semibold text-white">
                <span>Underweight</span>
                <span>Normal</span>
                <span>Overweight</span>
                <span>Obese</span>
              </div>
              <div
                className="absolute top-0 h-full w-1 bg-white shadow-lg"
                style={{
                  left: `${Math.min(100, Math.max(0, ((result.value - 15) / (40 - 15)) * 100))}%`
                }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>&lt; 18.5</span>
              <span>18.5 - 24.9</span>
              <span>25 - 29.9</span>
              <span>≥ 30</span>
            </div>
          </div>

          {/* Suggestions */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Personalized Suggestions</h3>
            <ul className="space-y-3">
              {result.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-brand-600 mr-3 mt-1">✓</span>
                  <span className="text-gray-700">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">About BMI</h3>
        <p className="text-gray-600 mb-4">
          Body Mass Index (BMI) is a measure of body fat based on height and weight. 
          It provides a general indication of whether your weight is healthy for your height.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="bg-blue-100 rounded-lg p-3 text-center">
            <div className="font-semibold text-blue-800">Underweight</div>
            <div className="text-blue-600">&lt; 18.5</div>
          </div>
          <div className="bg-green-100 rounded-lg p-3 text-center">
            <div className="font-semibold text-green-800">Normal</div>
            <div className="text-green-600">18.5 - 24.9</div>
          </div>
          <div className="bg-orange-100 rounded-lg p-3 text-center">
            <div className="font-semibold text-orange-800">Overweight</div>
            <div className="text-orange-600">25 - 29.9</div>
          </div>
          <div className="bg-red-100 rounded-lg p-3 text-center">
            <div className="font-semibold text-red-800">Obese</div>
            <div className="text-red-600">≥ 30</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;

