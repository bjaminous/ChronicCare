import React, { ReactNode } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import ChatbotWidget from './components/chatbot/ChatbotWidget';

interface LayoutProps {
    children: ReactNode;
    showSidebar?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, showSidebar = true }) => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
            <Header onMenuClick={toggleSidebar} />
            <div className="flex flex-1 overflow-hidden relative">
                {showSidebar && (
                    <>
                        {/* Overlay for mobile sidebar */}
                        <div
                            className={`fixed inset-0 bg-black/50 z-20 lg:hidden backdrop-blur-sm transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
                            onClick={closeSidebar}
                        />
                        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
                    </>
                )}
                <main className={`flex-1 overflow-y-auto p-4 md:p-8 transition-all duration-300 ${showSidebar ? 'lg:ml-64' : ''}`}>
                    <div className="max-w-7xl mx-auto min-h-full flex flex-col">
                        <div className="flex-1">
                            {children}
                        </div>
                        <Footer />
                    </div>
                </main>
                <ChatbotWidget />
            </div>
        </div>
    );
};

export default Layout;
