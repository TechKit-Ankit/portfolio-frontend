import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api, { API_URL } from '../utils/api';
import emailjs from '@emailjs/browser';

const Home = () => {
    const [projects, setProjects] = useState([]);
    const [resume, setResume] = useState(null);
    const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setError(null);
            const [projectsRes, resumeRes] = await Promise.all([
                api.get('/projects'),
                api.get('/resume')
            ]);
            setProjects(projectsRes.data || []);
            setResume(resumeRes.data?.url ? resumeRes.data : null);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError('Unable to load data. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            await emailjs.send(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                {
                    from_name: data.name,
                    from_email: data.email,
                    message: data.message,
                },
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            );
            alert('Message sent successfully!');
            reset();
        } catch (error) {
            console.error('Error sending email:', error);
            alert('Failed to send message. Please try again.');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#1b1a2e]">
                <div className="animate-spin h-12 w-12 border-t-2 border-[#c770f0]"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#1b1a2e] text-[#FAFAFA] font-body selection:bg-[#c770f0] selection:text-[#000000]">
            {/* Navigation */}
            <header className="fixed top-0 left-0 right-0 z-50 glass-morphic border-b border-white/10">
                <div className="max-w-7xl mx-auto px-10 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="font-mono text-xl text-[#c770f0]">portfolio.dev</span>
                    </div>
                    <nav className="hidden md:flex items-center gap-10">
                        {['Projects', 'About', 'Contact'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="font-mono text-sm text-[#FAFAFA] hover:text-[#c770f0] transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <button className="flex items-center gap-2 px-4 py-2 border border-[#c770f0] text-[#c770f0] rounded-sm font-mono text-xs hover:bg-[#c770f0]/10 transition-all">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-.755 1.688-1.54 1.118l-3.976-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.784.57-1.838-.197-1.539-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                            star on github
                        </button>
                    </nav>
                </div>
            </header>

            {/* Hero Section */}
            <section className="pt-40 pb-20 px-10 min-h-[90vh] flex flex-col justify-center">
                <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center gap-20">
                    <div className="flex-1">
                        <p className="text-[#FAFAFA] text-2xl font-mono mb-4">Hi There! 👋</p>
                        <h1 className="text-5xl md:text-7xl font-mono font-bold mb-8 text-[#c770f0]">
                            I'M ANKIT
                        </h1>
                        <div className="flex items-center gap-4 text-2xl font-mono">
                            <span className="text-[#adb0bb]">{">"} $ cat stack.txt</span>
                            <span className="text-[#c770f0] typewriter">full stack developer</span>
                        </div>
                        <div className="mt-12 flex flex-wrap gap-4">
                            {resume?.url && (
                                <>
                                    <button
                                        onClick={() => setIsResumeModalOpen(true)}
                                        className="inline-block px-10 py-4 bg-[#c770f0] text-[#000000] font-mono font-bold rounded-sm hover:purple-glow transition-all"
                                    >
                                        VIEW CV
                                    </button>
                                    <a
                                        href={`${API_URL}/resume/download`}
                                        className="inline-flex items-center justify-center px-10 py-4 border border-[#c770f0] text-[#c770f0] font-mono font-bold rounded-sm hover:bg-[#c770f0]/10 transition-all"
                                    >
                                        DOWNLOAD
                                    </a>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="flex-1 w-full max-w-[500px]">
                        <img
                            src="https://raw.githubusercontent.com/soumyajit4419/Portfolio/master/src/Assets/home-main.svg"
                            alt="hero illustration"
                            className="w-full h-auto"
                        />
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section className="py-32 px-10" id="projects">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-20">
                        <h2 className="text-3xl font-mono text-[#c770f0] mb-4">// featured_works.json</h2>
                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-sm font-mono text-center mb-8">
                            {error}
                        </div>
                    )}

                    {projects.length === 0 ? (
                        <div className="glass-morphic coming-soon-glow border border-[#c770f0]/20 rounded-sm py-20 px-8 text-center">
                            {/* Terminal window dots */}
                            <div className="flex items-center gap-2 mb-12 justify-center">
                                <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500/60"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
                                <span className="ml-4 text-[#6B7280] font-mono text-xs tracking-widest">terminal — projects.sh</span>
                            </div>

                            {/* Code block */}
                            <div className="max-w-md mx-auto text-left bg-[#0a0a0a]/60 border border-white/5 rounded-sm p-6 mb-10 font-mono text-sm">
                                <p className="text-[#6B7280] mb-1">$ <span className="text-[#adb0bb]">git status</span></p>
                                <p className="text-[#6B7280] mb-3">On branch <span className="text-[#c770f0]">main</span></p>
                                <p className="text-[#adb0bb] mb-1">Untracked files:</p>
                                <p className="text-[#6B7280] pl-4">new_projects/ <span className="text-[#10B981]">(in progress)</span></p>
                                <p className="text-[#6B7280] mt-3">$ <span className="text-[#FAFAFA]">deploy --push-soon</span><span className="cursor-blink text-[#c770f0]">▌</span></p>
                            </div>

                            {/* Main message */}
                            <h3 className="text-4xl font-mono font-bold text-[#c770f0] mb-3 tracking-tight">Coming Soon</h3>
                            <p className="text-[#adb0bb] font-mono text-sm mb-8 leading-relaxed">
                                Projects are currently under active development.<br />
                                <span className="text-[#6B7280]">// pushing to production soon</span>
                            </p>

                            {/* Progress bar */}
                            <div className="max-w-xs mx-auto">
                                <div className="flex justify-between font-mono text-xs text-[#6B7280] mb-2">
                                    <span>build progress</span>
                                    <span className="text-[#c770f0]">..working</span>
                                </div>
                                <div className="w-full h-px bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-[#c770f0]/40 to-[#c770f0] w-2/3 rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                            {projects.filter(p => p.status !== 'archived').map((project) => (
                                <div
                                    key={project._id}
                                    className="group glass-morphic border rounded-sm overflow-hidden transition-all duration-500 hover:purple-glow-hover"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0a0a0a]">
                                        <img
                                            src={project.image.url}
                                            alt={project.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100"
                                        />
                                    </div>
                                    <div className="p-8">
                                        <h3 className="text-2xl font-mono font-bold mb-4 text-[#FAFAFA] group-hover:text-[#c770f0] transition-colors">{project.name}</h3>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2 mb-8">
                                            {project.techStack.map((tech, idx) => (
                                                <span
                                                    key={idx}
                                                    className="text-xs font-mono text-[#adb0bb]"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex gap-4">
                                            {project.githubLink && (
                                                <a
                                                    href={project.githubLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 text-center py-2.5 glass-morphic border border-[#c770f0]/30 text-xs font-mono text-[#c770f0] hover:bg-[#c770f0]/10 transition-colors rounded-sm"
                                                >
                                                    Source
                                                </a>
                                            )}
                                            {project.isHosted && project.hostedLink && (
                                                <a
                                                    href={project.hostedLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex-1 text-center py-2.5 bg-[#c770f0] text-xs font-mono font-bold text-[#000000] hover:purple-glow transition-colors rounded-sm"
                                                >
                                                    Live
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* Skills Section */}
            <section className="py-32 px-10" id="about">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-mono text-[#c770f0] mb-20">// professional_skillset.log</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                        {[
                            { name: 'Frontend', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
                            { name: 'Backend', icon: 'M5 12h14M5 12l4-4m-4 4l4 4' },
                            { name: 'Database', icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4' },
                            { name: 'Cloud', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
                            { name: 'Technical', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' }
                        ].map((skill, idx) => (
                            <div key={idx} className="glass-morphic aspect-square flex flex-col items-center justify-center gap-4 rounded-sm hover:scale-105 transition-all text-[#c770f0] purple-glow-hover cursor-default">
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={skill.icon} />
                                </svg>
                                <span className="font-mono text-sm uppercase tracking-widest">{skill.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section className="py-32 px-10 bg-[#0a0a0a]/50" id="contact">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-3xl font-mono text-[#c770f0] mb-8">// find_me_on.sh</h2>
                        <p className="text-[#adb0bb] font-mono text-lg leading-relaxed mb-12 max-w-md">
                            Feel free to reach out for collaborations or just a technical chat.
                        </p>
                        <div className="space-y-6">
                            <div className="group cursor-pointer">
                                <p className="font-mono text-xs text-[#6B7280] mb-1">{"$ echo $EMAIL"}</p>
                                <p className="text-[#FAFAFA] text-xl font-mono group-hover:text-[#c770f0] transition-colors">hello@heyankit.in</p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-morphic p-10 rounded-sm">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 font-mono">
                                <div>
                                    <label className="block text-xs text-[#6B7280] mb-3 uppercase tracking-widest">Name</label>
                                    <input
                                        {...register('name', { required: 'Name is required' })}
                                        className="w-full bg-transparent border-b border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-colors py-2"
                                        placeholder="user@name"
                                    />
                                    {errors.name && <span className="text-red-400 text-[10px] mt-2 block">{errors.name.message}</span>}
                                </div>
                                <div>
                                    <label className="block text-xs text-[#6B7280] mb-3 uppercase tracking-widest">Email</label>
                                    <input
                                        {...register('email', { required: 'Email is required' })}
                                        className="w-full bg-transparent border-b border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-colors py-2"
                                        placeholder="user@domain.com"
                                    />
                                    {errors.email && <span className="text-red-400 text-[10px] mt-2 block">{errors.email.message}</span>}
                                </div>
                            </div>
                            <div className="mb-12 font-mono">
                                <label className="block text-xs text-[#6B7280] mb-3 uppercase tracking-widest">Message</label>
                                <textarea
                                    {...register('message', { required: 'Message is required' })}
                                    rows="4"
                                    className="w-full bg-transparent border-b border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-colors resize-none py-2"
                                    placeholder="cat <<EOF > message.txt"
                                />
                                {errors.message && <span className="text-red-400 text-[10px] mt-2 block">{errors.message.message}</span>}
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full py-4 bg-[#c770f0] font-mono font-bold text-[#000000] hover:purple-glow transition-all disabled:opacity-50 rounded-sm"
                            >
                                {isSubmitting ? 'SENDING...' : 'DISPATCH MESSAGE'}
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-20 px-10 glass-morphic border-t border-white/10">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 font-mono">
                    <p className="text-xs text-[#6B7280]">Designed & Built by Ankit</p>
                    <p className="text-xs text-[#6B7280]">© 2026 dev_ankit --version 3.0.0</p>
                    <div className="flex gap-8">
                        {['LinkedIn', 'GitHub', 'Twitter'].map((social) => (
                            <a key={social} href="#" className="text-xs text-[#FAFAFA] hover:text-[#c770f0] transition-colors">{social}</a>
                        ))}
                    </div>
                </div>
            </footer>

            {/* Resume Modal */}
            {isResumeModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-10">
                    <div className="w-full max-w-5xl h-full max-h-[90vh] bg-[#0a0a0a] border border-[#c770f0]/30 rounded-sm flex flex-col overflow-hidden glass-morphic relative">
                        {/* Modal Header */}
                        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-[#0a0a0a]">
                            <div className="flex items-center gap-3">
                                <span className="font-mono text-sm text-[#c770f0]">// resume_viewer.exe</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <a
                                    href={`${API_URL}/resume/download`}
                                    className="flex items-center gap-2 px-4 py-2 bg-[#c770f0] text-[#000000] font-mono text-xs font-bold rounded-sm hover:purple-glow transition-all"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                    DOWNLOAD
                                </a>
                                <button 
                                    onClick={() => setIsResumeModalOpen(false)}
                                    className="text-[#adb0bb] hover:text-red-500 transition-colors"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                        
                        {/* Modal Body */}
                        <div className="flex-1 w-full bg-white/5 relative overflow-hidden">
                            {resume?.url ? (
                                <iframe
                                    src={`https://docs.google.com/viewer?url=${encodeURIComponent(resume.url)}&embedded=true`}
                                    className="w-full h-full border-none"
                                    title="Resume Document"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full font-mono text-[#adb0bb]">
                                    No document available.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Home;
