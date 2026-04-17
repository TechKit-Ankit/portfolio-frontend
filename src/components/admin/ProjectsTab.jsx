import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../utils/api';

const ProjectsTab = () => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingProject, setEditingProject] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await api.get('/projects');
            setProjects(response.data);
        } catch (error) {
            console.error('Error fetching projects:', error);
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            formData.append('name', data.name);
            formData.append('status', data.status);
            formData.append('techStack', JSON.stringify(data.techStack.split(',').map(t => t.trim())));
            if (data.githubLink) formData.append('githubLink', data.githubLink);
            if (data.hostedLink) formData.append('hostedLink', data.hostedLink);
            formData.append('isHosted', data.isHosted || false);

            if (data.image && data.image[0]) {
                formData.append('image', data.image[0]);
            }

            if (editingProject) {
                await api.put(`/projects/${editingProject._id}`, formData);
                alert('Project updated successfully!');
            } else {
                await api.post('/projects', formData);
                alert('Project created successfully!');
            }

            fetchProjects();
            resetForm();
        } catch (error) {
            console.error('Error saving project:', error);
            alert('Failed to save project');
        }
    };

    const handleEdit = (project) => {
        setEditingProject(project);
        setValue('name', project.name);
        setValue('status', project.status);
        setValue('techStack', project.techStack.join(', '));
        setValue('githubLink', project.githubLink || '');
        setValue('hostedLink', project.hostedLink || '');
        setValue('isHosted', project.isHosted);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this project?')) return;
        try {
            await api.delete(`/projects/${id}`);
            alert('Project deleted successfully!');
            fetchProjects();
        } catch (error) {
            console.error('Error deleting project:', error);
            alert('Failed to delete project');
        }
    };

    const resetForm = () => {
        reset();
        setEditingProject(null);
        setShowForm(false);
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
            <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
                <h2 className="text-xl font-bold tracking-tight text-[#FAFAFA]">$ list --all projects</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="text-[10px] uppercase tracking-[0.2em] font-bold px-6 py-2 border border-[#c770f0] text-[#c770f0] hover:bg-[#c770f0]/10 transition-all rounded-sm purple-glow"
                >
                    {showForm ? 'void --cancel' : 'exec --new entry'}
                </button>
            </div>

            {showForm && (
                <div className="border border-white/10 p-8 mb-12 bg-white/5 rounded-sm relative">
                    <h3 className="text-lg font-bold mb-8 text-[#c770f0] flex items-center gap-2">
                        <span>{editingProject ? '>' : '+'}</span> {editingProject ? 'patch_module --target="' + editingProject.name + '"' : 'init --module new_entry'}
                    </h3>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">prop: title</label>
                                <input
                                    {...register('name', { required: 'Name is required' })}
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm placeholder:text-white/20"
                                    placeholder="project_name_v1"
                                />
                                {errors.name && <p className="text-[#c770f0] text-[10px] mt-2 uppercase tracking-widest">{`!! ${errors.name.message}`}</p>}
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">prop: visual_asset {!editingProject && '*'}</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    {...register('image', { required: !editingProject && 'Image is required' })}
                                    className="w-full text-xs text-[#adb0bb] file:mr-4 file:py-2 file:px-4 file:rounded-sm file:border file:border-white/10 file:text-[10px] file:uppercase file:tracking-widest file:font-semibold file:bg-white/5 file:text-[#FAFAFA] hover:file:bg-[#c770f0]/20 hover:file:text-[#c770f0] transition-all"
                                />
                                {errors.image && <p className="text-[#c770f0] text-[10px] mt-2 uppercase tracking-widest">{`!! ${errors.image.message}`}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">prop: arch_status</label>
                                <select
                                    {...register('status', { required: 'Status is required' })}
                                    className="w-full px-4 py-3 bg-[#1b1a2e] border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm appearance-none"
                                >
                                    <option value="in-progress">In Development</option>
                                    <option value="completed">Operational</option>
                                    <option value="archived">Stored</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">prop: tech_stack</label>
                                <input
                                    {...register('techStack', { required: 'Tech stack is required' })}
                                    placeholder="React, Node.js, Engine"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm"
                                />
                                {errors.techStack && <p className="text-[#c770f0] text-[10px] mt-2 uppercase tracking-widest">{`!! ${errors.techStack.message}`}</p>}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">prop: repo_url</label>
                                <input
                                    {...register('githubLink')}
                                    placeholder="https://github.com/archive"
                                    className="w-full px-4 py-3 bg-white/5 border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm"
                                />
                            </div>

                            <div className="flex items-center gap-6">
                                <label className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        {...register('isHosted')}
                                        className="w-4 h-4 appearance-none border border-white/10 checked:bg-[#c770f0] rounded-sm transition-all"
                                    />
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] group-hover:text-[#FAFAFA] transition-colors">--deploy-ready</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">prop: deploy_url</label>
                            <input
                                {...register('hostedLink')}
                                placeholder="https://live.deploy"
                                className="w-full px-4 py-3 bg-white/5 border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm"
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <button
                                type="submit"
                                className="flex-1 py-4 bg-[#c770f0] text-[10px] uppercase tracking-[0.3em] font-bold text-[#000000] hover:purple-glow transition-all rounded-sm"
                            >
                                {editingProject ? 'exec --patch' : 'exec --init'}
                            </button>
                            <button
                                type="button"
                                onClick={resetForm}
                                className="flex-1 py-4 border border-white/10 text-[10px] uppercase tracking-[0.3em] font-bold text-[#adb0bb] hover:text-[#FAFAFA] hover:border-[#FAFAFA] transition-all rounded-sm"
                            >
                                void --clear
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <div key={project._id} className="glass-morphic border border-white/10 rounded-sm overflow-hidden group hover:border-[#c770f0] transition-all duration-500">
                        <div className="h-40 overflow-hidden bg-[#0a0a0a]">
                            <img src={project.image.url} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-80" />
                        </div>
                        <div className="p-6 relative">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-[#FAFAFA] group-hover:text-[#c770f0] transition-colors">{project.name}</h3>
                                <span className="text-[8px] uppercase tracking-widest px-2 py-0.5 border border-white/10 text-[#adb0bb] font-mono">{project.status}</span>
                            </div>
                            <div className="flex gap-x-3 gap-y-1 mb-6 flex-wrap">
                                {project.techStack.map((tech, idx) => (
                                    <span key={idx} className="text-[9px] uppercase tracking-widest text-[#adb0bb]/60 font-mono">
                                        {`#${tech}`}
                                    </span>
                                ))}
                            </div>
                            <div className="flex gap-3">
                                <button
                                    onClick={() => handleEdit(project)}
                                    className="flex-1 py-2 border border-white/10 text-[9px] uppercase tracking-widest font-bold text-[#adb0bb] hover:border-[#c770f0] hover:text-[#c770f0] transition-all rounded-sm"
                                >
                                    patch
                                </button>
                                <button
                                    onClick={() => handleDelete(project._id)}
                                    className="flex-1 py-2 border border-white/10 text-[9px] uppercase tracking-widest font-bold text-red-500/40 hover:text-red-500 hover:border-red-500/40 transition-all rounded-sm"
                                >
                                    purge
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProjectsTab;
