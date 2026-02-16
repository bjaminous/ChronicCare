import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-gray-200 py-6 px-6 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} ChronicCare. Tous droits réservés.
                </div>
                <div className="flex gap-6 text-sm text-gray-400">
                    <a href="#" className="hover:text-primary-600 transition-colors">Politique de confidentialité</a>
                    <a href="#" className="hover:text-primary-600 transition-colors">Conditions d'utilisation</a>
                    <a href="#" className="hover:text-primary-600 transition-colors">Contact</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
