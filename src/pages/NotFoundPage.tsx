import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Home, AlertTriangle, ArrowRight } from 'lucide-react';
import { wheelTemplates, wheelPath } from '../data/wheelTemplates';

const NotFoundPage: React.FC = () => {
    // Get 3 random popular wheels
    const popularWheels = wheelTemplates.slice(0, 3);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#fcfbff] px-4 py-16 text-center">
            <Helmet>
                <title>404 - Page Not Found | SpinWheelHub</title>
                <meta name="robots" content="noindex, nofollow" />
            </Helmet>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
            >
                <div className="inline-block p-4 bg-red-500/10 rounded-full mb-6">
                    <AlertTriangle className="w-16 h-16 text-red-500" />
                </div>

                <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 mb-4">Page Not Found</h1>
                <p className="text-xl text-slate-500 mb-8">
                    Oops! The spin wheel you are looking for has rolled away.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
                    <Link
                        to="/"
                        className="px-8 py-3 bg-gradient-to-br from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white shadow-lg shadow-purple-500/25 rounded-xl font-bold transition-all flex items-center gap-2"
                    >
                        <Home className="w-5 h-5" />
                        Go Home
                    </Link>
                    <Link
                        to="/hub"
                        className="px-8 py-3 bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 shadow-sm rounded-xl font-bold transition-all"
                    >
                        Browse All Wheels
                    </Link>
                </div>

                <div className="border-t border-slate-200 pt-8">
                    <h2 className="text-lg font-semibold text-slate-600 mb-6">Popular Wheels</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                        {popularWheels.map(wheel => (
                            <Link
                                key={wheel.id}
                                to={wheelPath(wheel)}
                                className="block p-4 bg-white rounded-xl border border-slate-200 hover:border-purple-200 hover:shadow-md transition-colors group"
                            >
                                <h3 className="text-purple-700 font-bold group-hover:text-fuchsia-700 transition-colors flex items-center gap-2">
                                    {wheel.title}
                                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </h3>
                                <p className="text-xs text-slate-500 mt-1 line-clamp-1">{wheel.description}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFoundPage;
