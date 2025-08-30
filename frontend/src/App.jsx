import React, { useState } from 'react';
import './index.css'; // Ensure Tailwind CSS is imported
import axios from 'axios';

function App() {
    const [text, setText] = useState('');
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!text.trim()) return; // Don't submit empty text
        setLoading(true);
        setResult(null);
        try {
            // Call the Node.js backend endpoint
            const response = await axios.post('http://localhost:5000/api/sentiment', { text });
            setResult(response.data);
        } catch (error) {
            console.error('Error fetching sentiment:', error);
            alert('Failed to get sentiment. Make sure all backend services are running.');
        }
        setLoading(false);
    };

    // Helper function to dynamically change styles based on sentiment
    const getSentimentStyles = (label) => {
        if (label === 'positive') {
            return {
                borderColor: '#22c55e', // Tailwind's green-500
                textColor: '#22c55e'
            };
        }
        if (label === 'negative') {
            return {
                borderColor: '#ef4444', // Tailwind's red-500
                textColor: '#ef4444'
            };
        }
        // Default for 'neutral'
        return {
            borderColor: '#6b7280', // Tailwind's gray-500
            textColor: '#6b7280'
        };
    };

    return (
        // Main container with a sleek dark theme and centered content
        <div className="bg-slate-900 min-h-screen flex flex-col items-center justify-center font-sans p-4">

            {/* Main content card */}
            <div className="w-full max-w-2xl bg-slate-800 rounded-xl shadow-2xl p-6 md:p-8 border border-slate-700">

                {/* Header Section */}
                <div className="flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-indigo-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                    <h1 className="text-3xl font-bold text-slate-100">Financial Sentiment Analysis</h1>
                </div>
                
                {/* Form Section */}
                <form onSubmit={handleSubmit}>
                    <textarea
                        className="w-full bg-slate-900 text-slate-200 border-2 border-slate-700 rounded-lg p-4 mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Enter a financial headline like 'Company X reports record profits...'"
                        rows="4"
                    />
                    <button
                        type="submit"
                        disabled={loading || !text.trim()}
                        className="w-full py-3 px-4 font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg shadow-md hover:opacity-90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Analyzing...' : 'Analyze Sentiment'}
                    </button>
                </form>

                {/* Result Display Section */}
                {result && (
                    <div
                        className="mt-6 p-5 border-l-4 rounded-r-lg bg-slate-700/50 transition-all duration-500"
                        style={{ borderColor: getSentimentStyles(result.label).borderColor }}
                    >
                        <h2 className="text-xl font-semibold text-slate-100 mb-2">Analysis Result</h2>
                        <div className="flex justify-between items-center">
                            <p className="text-lg text-slate-300">
                                Sentiment: <span className="font-bold" style={{ color: getSentimentStyles(result.label).textColor }}>{result.label.toUpperCase()}</span>
                            </p>
                            <p className="text-lg text-slate-300">
                                Confidence: <span className="font-bold text-slate-100">{Math.round(result.score * 100)}%</span>
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <footer className="mt-8 text-sm text-slate-500 text-white">
                <p>Made by Harkirat Singh</p>
            </footer>
        </div>
    );
}

export default App;