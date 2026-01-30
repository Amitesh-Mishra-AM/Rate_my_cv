"use client";
import { CheckCircle, AlertCircle, TrendingUp } from "lucide-react";

export default function AnalysisResult({ analysis }) {
    if (!analysis) return null;

    const { score, summary, strengths, weaknesses, improvements } = analysis;

    // Color logic
    const getScoreColor = (s) => {
        if (s >= 80) return "text-green-600 border-green-200 bg-green-50";
        if (s >= 50) return "text-yellow-600 border-yellow-200 bg-yellow-50";
        return "text-red-600 border-red-200 bg-red-50";
    };

    return (
        <div className="w-full max-w-4xl mx-auto mt-12 space-y-8 animate-in slide-in-from-bottom-4 duration-700 pb-12">

            {/* Score Section */}
            <div className="flex flex-col items-center">
                <div className={`relative flex items-center justify-center w-40 h-40 rounded-full border-4 shadow-xl ${getScoreColor(score)} bg-white`}>
                    <span className="text-5xl font-bold">{score}</span>
                    <span className="absolute bottom-4 text-xs font-bold uppercase tracking-widest opacity-70">Match</span>
                </div>
                <h2 className="mt-6 text-3xl font-bold text-gray-900">
                    {score >= 80 ? "Excellent Match!" : score >= 50 ? "Good Potential" : "Needs Optimization"}
                </h2>
                <p className="mt-3 text-center text-gray-600 max-w-2xl text-lg leading-relaxed">{summary}</p>
            </div>

            {/* Details Grid */}
            <div className="grid md:grid-cols-2 gap-6">

                {/* Strengths */}
                <div className="p-6 bg-white/60 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
                    <h3 className="flex items-center mb-4 text-lg font-bold text-green-700">
                        <CheckCircle className="w-6 h-6 mr-2" /> Strengths
                    </h3>
                    <ul className="space-y-3">
                        {strengths.map((item, i) => (
                            <li key={i} className="flex items-start text-gray-700">
                                <span className="mr-3 mt-1.5 block w-2 h-2 rounded-full bg-green-500 flex-shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Weaknesses */}
                <div className="p-6 bg-white/60 backdrop-blur-md rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
                    <h3 className="flex items-center mb-4 text-lg font-bold text-red-700">
                        <AlertCircle className="w-6 h-6 mr-2" /> Gaps
                    </h3>
                    <ul className="space-y-3">
                        {weaknesses.map((item, i) => (
                            <li key={i} className="flex items-start text-gray-700">
                                <span className="mr-3 mt-1.5 block w-2 h-2 rounded-full bg-red-500 flex-shrink-0"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Improvements */}
            <div className="p-8 bg-blue-50/80 rounded-3xl border border-blue-100 shadow-inner">
                <h3 className="flex items-center mb-6 text-xl font-bold text-blue-900">
                    <TrendingUp className="w-6 h-6 mr-2" /> Action Plan
                </h3>
                <ul className="grid gap-4">
                    {improvements.map((item, i) => (
                        <li key={i} className="flex items-center p-4 bg-white rounded-xl border border-blue-100 shadow-sm text-blue-900 font-medium">
                            <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-600 text-white rounded-full text-sm font-bold mr-4">
                                {i + 1}
                            </span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    );
}
