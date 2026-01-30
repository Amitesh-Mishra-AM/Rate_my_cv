"use client";
import { useState } from "react";
import { Upload, FileText, X } from "lucide-react";

export default function FileUpload({ onFileSelect }) {
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState(null);

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (uploadedFile) => {
        if (uploadedFile.type === "application/pdf") {
            setFile(uploadedFile);
            onFileSelect(uploadedFile);
        } else {
            alert("Please upload a PDF file.");
        }
    }

    const removeFile = () => {
        setFile(null);
        onFileSelect(null);
    }

    return (
        <div className="w-full max-w-xl mx-auto mb-8">
            <label
                htmlFor="file-upload"
                className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl cursor-pointer transition-all duration-300 ease-in-out bg-white/50 backdrop-blur-sm
        ${dragActive ? "border-blue-500 bg-blue-50/50 scale-[1.02]" : "border-gray-300 hover:border-gray-400 hover:bg-white/80"}
        ${file ? "border-green-500 bg-green-50/50" : ""}
        `}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    id="file-upload"
                    type="file"
                    className="hidden"
                    accept=".pdf"
                    onChange={handleChange}
                    disabled={!!file}
                />

                {file ? (
                    <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
                        <div className="p-4 bg-white rounded-full shadow-lg mb-3">
                            <FileText className="w-8 h-8 text-green-500" />
                        </div>
                        <p className="text-sm font-medium text-gray-700">{file.name}</p>
                        <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        <button
                            onClick={(e) => { e.preventDefault(); removeFile(); }}
                            className="absolute top-4 right-4 p-1 bg-white rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <div className="flex flex-col items-center text-center p-6">
                        <div className={`p-4 rounded-full mb-3 transition-colors ${dragActive ? "bg-blue-100" : "bg-gray-100"}`}>
                            <Upload className={`w-8 h-8 ${dragActive ? "text-blue-500" : "text-gray-400"}`} />
                        </div>
                        <p className="mb-1 text-lg font-semibold text-gray-700">
                            {dragActive ? "Drop your resume here" : "Upload your Resume"}
                        </p>
                        <p className="text-sm text-gray-500">
                            Drag & drop or click to browse (PDF only)
                        </p>
                    </div>
                )}
            </label>
        </div>
    );
}
