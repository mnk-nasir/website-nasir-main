import React from 'react';

const Tabs = ({ activeTab, setActiveTab }) => {
    const tabs = ['Overview', 'Projects', 'Publications', 'Community', 'Recognition'];

    return (
        <nav className="top-tabs">
            {tabs.map(tab => (
                <button
                    key={tab}
                    className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                >
                    {tab}
                </button>
            ))}
        </nav>
    );
};

export default Tabs;
