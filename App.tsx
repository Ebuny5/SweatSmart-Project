import React, { useState } from 'react';
import { AnalysisResult } from './types';
import { analyzeImage } from './services/geminiService';
import ImageCapture from './components/FileUpload';
import LoadingState from './components/LoadingState';
import AnalysisResults from './components/AnalysisResults';
import { Header } from './components/Header';

const App: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageCapture = async (base64ImageDataUrl: string, mimeType: string) => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    setImagePreview(base64ImageDataUrl);

    try {
      const base64data = base64ImageDataUrl.split(',')[1];
      const result = await analyzeImage(base64data, mimeType);
      setAnalysisResult(result);
    } catch (err) {
      setError('Failed to analyze image. Please try again with a clear image of a palm, foot, or sole.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysisResult(null);
    setImagePreview(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Header />
      <main className="p-4 sm:p-6 md:p-8 max-w-2xl mx-auto">
        {!analysisResult && !isLoading && !error && (
          <ImageCapture onImageCapture={handleImageCapture} />
        )}
        
        {isLoading && (
          <LoadingState />
        )}

        {error && !isLoading && (
          <div className="text-center p-8 bg-white rounded-xl shadow-md">
            <h2 className="text-xl font-semibold text-red-600 mb-4">Analysis Failed</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={handleReset}
              className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition"
            >
              Try Again
            </button>
          </div>
        )}

        {analysisResult && !isLoading && (
          <AnalysisResults result={analysisResult} onReset={handleReset} imagePreview={imagePreview} />
        )}
      </main>
    </div>
  );
};

export default App;