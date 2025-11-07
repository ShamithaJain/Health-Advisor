import { useState } from 'react';

interface AnalysisResult {
  parameters: { name: string; value: string; status: 'normal' | 'abnormal' | 'warning' }[];
  abnormalities: string[];
  insights: string[];
  reportDate: string;
}

const ReportAnalysis = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert('Please select a file to analyze');
      return;
    }

    setLoading(true);
    // Simulate API call - Replace with actual backend API endpoint
    setTimeout(() => {
      // Mock analysis result - Replace with actual API response
      setAnalysis({
        parameters: [
          { name: 'Hemoglobin', value: '14.2 g/dL', status: 'normal' },
          { name: 'White Blood Cells', value: '7,500 /μL', status: 'normal' },
          { name: 'Blood Glucose', value: '110 mg/dL', status: 'warning' },
          { name: 'Cholesterol', value: '240 mg/dL', status: 'abnormal' },
          { name: 'Blood Pressure', value: '130/85 mmHg', status: 'warning' },
        ],
        abnormalities: [
          'Cholesterol level is above the normal range (200 mg/dL)',
          'Blood pressure is slightly elevated'
        ],
        insights: [
          'Your cholesterol levels need attention. Consider dietary changes and regular monitoring.',
          'Blood glucose is at the upper limit. Maintain a balanced diet and monitor regularly.',
          'Overall, most parameters are within normal range. Continue healthy lifestyle practices.'
        ],
        reportDate: new Date().toLocaleDateString()
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="w-full space-y-4 sm:space-y-6 lg:space-y-8">
      <div className="text-center space-y-3 sm:space-y-4">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">Medical Report Analysis</h1>
        <p className="text-gray-600 text-sm sm:text-base lg:text-lg px-4">
          Upload your medical reports and get AI-powered analysis with automatic insights
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8 space-y-6">
        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-colors ${
            dragActive
              ? 'border-brand-500 bg-brand-50'
              : 'border-gray-300 hover:border-brand-400'
          }`}
        >
          <div className="space-y-4">
            <div className="text-6xl">📄</div>
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {file ? file.name : 'Upload Medical Report'}
              </h3>
              <p className="text-gray-600 mb-4">
                Drag and drop your PDF or text file here, or click to browse
              </p>
              <input
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block px-6 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors cursor-pointer"
              >
                Choose File
              </label>
            </div>
            {file && (
              <div className="mt-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {file.name} ({(file.size / 1024).toFixed(2)} KB)
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!file || loading}
          className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-lg font-semibold hover:from-brand-700 hover:to-brand-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing Report...
            </span>
          ) : (
            'Analyze Report'
          )}
        </button>
      </div>

      {/* Analysis Results */}
      {analysis && (
        <div className="space-y-6">
          {/* Key Parameters */}
          <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Parameters</h2>
            <div className="space-y-4">
              {analysis.parameters.map((param, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border border-gray-200"
                >
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900">{param.name}</div>
                    <div className="text-sm text-gray-600">{param.value}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {param.status === 'normal' && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        Normal
                      </span>
                    )}
                    {param.status === 'warning' && (
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm font-medium">
                        Warning
                      </span>
                    )}
                    {param.status === 'abnormal' && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                        Abnormal
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-sm text-gray-500">
              Report Date: {analysis.reportDate}
            </div>
          </div>

          {/* Abnormalities */}
          {analysis.abnormalities.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-red-900 mb-4 flex items-center gap-2">
                <span>⚠️</span>
                Detected Abnormalities
              </h2>
              <ul className="space-y-2">
                {analysis.abnormalities.map((abnormality, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-red-600 mr-2">•</span>
                    <span className="text-red-800">{abnormality}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Insights */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-8">
            <h2 className="text-xl font-bold text-blue-900 mb-4 flex items-center gap-2">
              <span>💡</span>
              AI-Generated Insights
            </h2>
            <ul className="space-y-3">
              {analysis.insights.map((insight, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-600 mr-3 mt-1">→</span>
                  <span className="text-blue-800">{insight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <p className="text-sm text-yellow-800">
              <strong>Important:</strong> This analysis is for informational purposes only and should not replace 
              professional medical advice. Please consult with a healthcare provider for accurate diagnosis and treatment.
            </p>
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">How It Works</h3>
        <ul className="space-y-2 text-gray-600">
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Upload your medical report in PDF or text format
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Our AI system extracts and analyzes key parameters automatically
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Get insights on abnormalities and personalized health recommendations
          </li>
          <li className="flex items-start">
            <span className="text-brand-600 mr-2">•</span>
            Track your health parameters over time for better monitoring
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ReportAnalysis;

