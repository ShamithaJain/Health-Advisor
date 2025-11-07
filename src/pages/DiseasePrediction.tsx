import { useState } from 'react';

const DiseasePrediction = () => {
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [currentSymptom, setCurrentSymptom] = useState('');
  const [prediction, setPrediction] = useState<{ disease: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const commonSymptoms = [
    'Fever', 'Cough', 'Headache', 'Fatigue', 'Nausea', 'Dizziness',
    'Chest Pain', 'Shortness of Breath', 'Joint Pain', 'Muscle Pain',
    'Sore Throat', 'Runny Nose', 'Diarrhea', 'Abdominal Pain', 'Back Pain',
    'Rash', 'Itching', 'Swelling', 'Weight Loss', 'Weight Gain'
  ];

  const addSymptom = (symptom: string) => {
    if (symptom && !symptoms.includes(symptom)) {
      setSymptoms([...symptoms, symptom]);
      setCurrentSymptom('');
    }
  };

  const removeSymptom = (symptom: string) => {
    setSymptoms(symptoms.filter(s => s !== symptom));
  };

  const handlePredict = async () => {
    if (symptoms.length === 0) {
      alert('Please add at least one symptom');
      return;
    }

    setLoading(true);
    // Simulate API call - Replace with actual backend API endpoint
    setTimeout(() => {
      // Mock prediction - Replace with actual API response
      setPrediction({
        disease: 'Common Cold',
        confidence: 85.5
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6 lg:space-y-8">
      <div className="text-center space-y-3 sm:space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Disease Prediction</h1>
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg px-4">
          Enter your symptoms to get AI-powered disease predictions with confidence scores
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
        {/* Symptom Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Add Symptoms
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={currentSymptom}
              onChange={(e) => setCurrentSymptom(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  addSymptom(currentSymptom);
                }
              }}
              placeholder="Type a symptom and press Enter"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            />
            <button
              onClick={() => addSymptom(currentSymptom)}
              className="px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        {/* Common Symptoms */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Common Symptoms (Click to Add)
          </label>
          <div className="flex flex-wrap gap-2">
            {commonSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => addSymptom(symptom)}
                disabled={symptoms.includes(symptom)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  symptoms.includes(symptom)
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-gray-100 text-gray-700 hover:bg-brand-100 hover:text-brand-700'
                }`}
              >
                {symptom}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Symptoms */}
        {symptoms.length > 0 && (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Selected Symptoms ({symptoms.length})
            </label>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((symptom) => (
                <span
                  key={symptom}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-brand-100 text-brand-700 rounded-lg font-medium"
                >
                  {symptom}
                  <button
                    onClick={() => removeSymptom(symptom)}
                    className="text-brand-700 hover:text-brand-900"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Predict Button */}
        <div className="pt-4">
          <button
            onClick={handlePredict}
            disabled={symptoms.length === 0 || loading}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-lg font-semibold hover:from-brand-700 hover:to-brand-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              'Predict Disease'
            )}
          </button>
        </div>
      </div>

      {/* Prediction Result */}
      {prediction && (
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl shadow-lg p-6 md:p-8 border border-green-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Prediction Result</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-600">Predicted Disease</label>
              <p className="text-3xl font-bold text-brand-700 mt-1">{prediction.disease}</p>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600">Confidence Score</label>
              <div className="mt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-gray-900">{prediction.confidence}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${prediction.confidence}%` }}
                  ></div>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> This is a prediction based on symptoms and should not replace professional medical advice. 
                Please consult with a healthcare provider for accurate diagnosis and treatment.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">How It Works</h3>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Add your symptoms using the input field or select from common symptoms
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Our AI-powered ML model analyzes your symptoms using trained disease datasets
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Get predictions with confidence scores to help you understand potential health conditions
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Always consult with a healthcare professional for accurate diagnosis
          </li>
        </ul>
      </div>
    </div>
  );
};

export default DiseasePrediction;

