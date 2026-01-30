"use client";

export default function JobDescriptionInput({ value, onChange }) {
    return (
        <div className="w-full max-w-xl mx-auto mb-8">
            <label htmlFor="jd-input" className="block mb-2 text-sm font-semibold text-gray-700">
                Job Description
            </label>
            <textarea
                id="jd-input"
                rows="6"
                className="block p-4 w-full text-sm text-gray-900 bg-white/50 backdrop-blur-sm rounded-2xl border border-gray-300 focus:ring-blue-500 focus:border-blue-500 transition-all resize-none shadow-sm focus:shadow-md hover:bg-white/80"
                placeholder="Paste the job description here (responsibilities, requirements, etc.)..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            ></textarea>
        </div>
    );
}
