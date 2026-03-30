import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white dark:bg-slate-950 border-t border-gray-200 dark:border-slate-800 py-8 px-6 mt-auto transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="text-gray-500 dark:text-slate-500 text-sm font-medium">
                    © {new Date().getFullYear()} VitaCare. Tous droits réservés.
                </div>
                <div className="flex flex-wrap justify-center gap-6 text-sm">
                    <a href="#" className="text-gray-400 dark:text-slate-600 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Politique de confidentialité</a>
                    <a href="#" className="text-gray-400 dark:text-slate-600 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Conditions d'utilisation</a>
                    <a href="#" className="text-gray-400 dark:text-slate-600 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
