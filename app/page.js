"use client";
import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import JobDescriptionInput from "@/components/JobDescriptionInput";
import AnalysisResult from "@/components/AnalysisResult";
import { Sparkles, ArrowRight } from "lucide-react";

export default function Home() {
    const [file, setFile] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleAnalyze = async () => {
        if (!file || !jobDescription) {
            setError("Please upload a resume and provide a job description.");
            return;
        }
        setError("");
        setLoading(true);
        setAnalysis(null);

        const formData = new FormData();
        formData.append("file", file);
        formData.append("jobDescription", jobDescription);

        try {
            const res = await fetch("/api/analyze", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || "Analysis failed");
            }

            setAnalysis(data);
            // Scroll to results
            setTimeout(() => {
                document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);

        } catch (err) {
            console.error(err);
            setError(err.message || "Something went wrong. Please check your API key if configured.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-gray-50 to-gray-50 text-gray-800 font-sans selection:bg-blue-100">

            <div className="max-w-4xl mx-auto px-6 py-16">

                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100/50 border border-blue-200 text-blue-700 text-xs font-semibold uppercase tracking-wider mb-4 animate-in slide-in-from-top-4 duration-500">
                        <Sparkles className="w-3 h-3 mr-2" /> AI-Powered ATS Checker
                    </div>
                    <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl animate-in slide-in-from-top-4 duration-700 delay-100">
                        Rate My <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">CV</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto animate-in slide-in-from-top-4 duration-700 delay-200">
                        Upload your resume and the job description to get an instant match score and actionable feedback.
                    </p>
                </div>

                {/* Main Content Area */}
                <div className="space-y-6 animate-in fade-in duration-1000 delay-300">

                    <FileUpload onFileSelect={setFile} />

                    <JobDescriptionInput
                        value={jobDescription}
                        onChange={setJobDescription}
                    />

                    {error && (
                        <div className="p-4 rounded-lg bg-red-50 text-red-600 text-center text-sm border border-red-100 w-full max-w-xl mx-auto animate-in shake">
                            {error}
                        </div>
                    )}

                    <div className="flex justify-center mt-8">
                        <button
                            onClick={handleAnalyze}
                            disabled={loading || !file || !jobDescription}
                            className={`
                group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white transition-all duration-200 
                bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full 
                hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:-translate-y-0.5
              `}
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Analyzing Profile...
                                </>
                            ) : (
                                <>
                                    Analyze Match <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>

                </div>

                {/* Results Section */}
                <div id="results">
                    <AnalysisResult analysis={analysis} />
                </div>

            </div>
        </main>
    );
}
