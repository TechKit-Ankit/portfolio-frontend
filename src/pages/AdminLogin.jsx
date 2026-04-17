import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';

const AdminLogin = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);
        setError('');
        try {
            const response = await api.post('/auth/login', data);
            login(response.data.token);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#1b1a2e] px-6 font-mono">
            <div className="max-w-md w-full glass-morphic border border-white/10 p-12 rounded-sm shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#c770f0] to-transparent opacity-50"></div>

                <div className="text-center mb-12">
                    <div className="w-16 h-16 border border-[#c770f0] flex items-center justify-center mx-auto mb-6 rounded-sm purple-glow">
                        <span className="text-2xl text-[#c770f0]">#</span>
                    </div>
                    <h1 className="text-2xl font-bold text-[#c770f0] tracking-tight">$ auth --secure</h1>
                    <p className="text-[#adb0bb] text-[10px] uppercase tracking-[0.3em] mt-3">Root Access Point</p>
                </div>

                {error && (
                    <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] uppercase tracking-widest text-center rounded-sm">
                        {`[ERROR]: ${error}`}
                    </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="mb-8">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">{">"} login_id</label>
                        <input
                            {...register('username', { required: 'Username is required' })}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm placeholder:text-white/20"
                            placeholder="root@admin"
                        />
                        {errors.username && (
                            <p className="text-[#c770f0] text-[10px] mt-2 uppercase tracking-widest">{`!! ${errors.username.message}`}</p>
                        )}
                    </div>
                    <div className="mb-12">
                        <label className="block text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] mb-3 font-semibold">{">"} access_token</label>
                        <input
                            type="password"
                            {...register('password', { required: 'Password is required' })}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 text-[#FAFAFA] focus:outline-none focus:border-[#c770f0] transition-all rounded-sm placeholder:text-white/20"
                            placeholder="••••••••"
                        />
                        {errors.password && (
                            <p className="text-[#c770f0] text-[10px] mt-2 uppercase tracking-widest">{`!! ${errors.password.message}`}</p>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 bg-[#c770f0] text-[11px] uppercase tracking-[0.3em] font-bold text-[#000000] hover:purple-glow transition-all disabled:opacity-50 rounded-sm"
                    >
                        {loading ? 'RUNNING AUTH...' : 'ESTABLISH LINK'}
                    </button>
                </form>

                <div className="mt-12 text-center">
                    <button
                        onClick={() => navigate('/')}
                        className="text-[10px] uppercase tracking-[0.3em] text-[#adb0bb] hover:text-[#c770f0] transition-colors"
                    >
                        {">"} EXIT_TO_MAIN
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
