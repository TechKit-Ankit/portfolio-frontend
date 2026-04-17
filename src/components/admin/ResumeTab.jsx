import { useState, useEffect } from 'react';
import api from '../../utils/api';

const ResumeTab = () => {
    const [resume, setResume] = useState(null);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        fetchResume();
    }, []);

    const fetchResume = async () => {
        try {
            const response = await api.get('/resume');
            setResume(response.data);
        } catch (error) {
            console.error('Error fetching resume:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file && file.type === 'application/pdf') {
            setSelectedFile(file);
        } else {
            alert('Please select a PDF file');
            e.target.value = '';
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) {
            alert('Please select a file first');
            return;
        }

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('resume', selectedFile);

            await api.post('/resume', formData);
            alert('Resume uploaded successfully!');
            setSelectedFile(null);
            fetchResume();
        } catch (error) {
            console.error('Error uploading resume:', error);
            alert('Failed to upload resume');
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm('Are you sure you want to delete the resume? This action cannot be undone.')) {
            return;
        }

        try {
            await api.delete('/resume');
            alert('Resume deleted successfully!');
            setResume(null);
        } catch (error) {
            console.error('Error deleting resume:', error);
            alert(error.response?.data?.message || 'Failed to delete resume');
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <div className="animate-spin h-8 w-8 border-t-2 border-[#C9A962]"></div>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-xl font-bold tracking-tight text-[#FAFAFA] mb-10 border-b border-white/10 pb-6">$ get --asset credentials</h2>

            <div className="border border-white/10 p-8 mb-10 bg-white/5 rounded-sm relative">
                <h3 className="text-lg font-bold mb-4 text-[#c770f0]">{">"} patch_asset</h3>
                <p className="text-[#adb0bb] text-xs uppercase tracking-widest leading-relaxed mb-8">
                    Specify a PDF document for repository integration. This replaces existing credential records.
                </p>
                <div className="space-y-8">
                    <div>
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-4 font-semibold">prop: upload_source (PDF)</label>
                        <input
                            type="file"
                            accept="application/pdf"
                            onChange={handleFileChange}
                            className="w-full text-xs text-[#adb0bb] file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border file:border-white/10 file:text-[10px] file:uppercase file:tracking-widest file:font-semibold file:bg-white/5 file:text-[#FAFAFA] hover:file:bg-[#c770f0]/20 hover:file:text-[#c770f0] transition-all"
                        />
                    </div>
                    {selectedFile && (
                        <p className="text-[10px] uppercase tracking-widest text-[#c770f0] flex items-center gap-2">
                            <span className="animate-pulse">●</span> Queued: {selectedFile.name}
                        </p>
                    )}
                    <button
                        onClick={handleUpload}
                        disabled={!selectedFile || uploading}
                        className="px-10 py-4 bg-[#c770f0] text-[10px] uppercase tracking-[0.3em] font-bold text-[#000000] hover:purple-glow transition-all disabled:opacity-50 rounded-sm"
                    >
                        {uploading ? 'RUNNING UPLOAD...' : 'EXEC --COMMIT'}
                    </button>
                </div>
            </div>

            {resume?.url && (
                <div className="border border-white/10 p-8 bg-white/5 rounded-sm">
                    <h3 className="text-lg font-bold mb-6 text-[#FAFAFA]">{">"} active_record</h3>
                    <div className="space-y-8">
                        <div className="flex items-center justify-between border-b border-white/10 pb-6">
                            <div>
                                <p className="text-[10px] uppercase tracking-[0.2em] text-[#c770f0] mb-1">Status: Operational</p>
                                {resume.originalName && (
                                    <p className="text-[#adb0bb] text-xs font-mono">
                                        Asset_ID: {resume.originalName}
                                    </p>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <a
                                href={resume.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center py-4 border border-white/10 text-[10px] uppercase tracking-[0.3em] font-bold text-[#adb0bb] hover:border-[#c770f0] hover:text-[#c770f0] transition-all rounded-sm"
                            >
                                inspect --view
                            </a>
                            <button
                                type="button"
                                onClick={handleDelete}
                                className="flex-1 py-4 border border-white/10 text-[10px] uppercase tracking-[0.3em] font-bold text-red-500/40 hover:text-red-500 hover:border-red-500/40 transition-all rounded-sm"
                            >
                                decomm --purge
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ResumeTab;
