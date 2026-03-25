import React, { useState } from 'react'
import './App.css'
import Layout from './components/Layout'
import Hero from './components/Hero'
import Articles from './components/Articles'
import TechCommunity from './components/TechCommunity'
import Conferences from './components/Conferences'
import Awards from './components/Awards'
import Mentorship from './components/Mentorship'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Tabs from './components/Tabs'

function App() {
    const [activeTab, setActiveTab] = useState('Overview');

    return (
        <Layout>
            <div className="content-card">
                <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
                
                <div className="tab-pane">
                    {activeTab === 'Overview' && (
                        <>
                            <Hero />
                            <Experience />
                            <Skills />
                        </>
                    )}
                    {activeTab === 'Projects' && <Projects />}
                    {activeTab === 'Publications' && <Articles />}
                    {activeTab === 'Community' && (
                        <>
                            <TechCommunity />
                            <Conferences />
                            <Mentorship />
                        </>
                    )}
                    {activeTab === 'Recognition' && (
                        <>
                            <Awards />
                            <Certifications />
                        </>
                    )}
                </div>
            </div>
        </Layout>
    )
}

export default App
