import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter, FaGlobe, FaPenNib } from 'react-icons/fa';
import profileImg from '../assets/uploaded_media_0_1770572251744.png'; // Assuming 0 is profile

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="profile-section">
                <div className="profile-image-container">
                    <img src={profileImg} alt="Mohammed Nasiruddin" className="profile-image" onError={(e) => { e.target.style.display = 'none'; console.log('Image not found') }} />
                </div>
                <h2 className="profile-name">Mohammed Nasiruddin</h2>
                <p className="profile-title">Platform Engineer | Specialist in Product-Led Design & AI-Enabled Architecture</p>

                <div className="social-links">
                    <a href="https://github.com/mnk-nasir" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
                    <a href="https://www.linkedin.com/in/nasiruddin-md/" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
                    <a href="mailto:mnk.nasiruddin@gmail.com"><FaEnvelope /></a>
                    <a href="https://x.com/Naseerk65336813" target="_blank" rel="noopener noreferrer"><FaTwitter /></a>
                    <a href="https://quiddity.beehiiv.com/" target="_blank" rel="noopener noreferrer" title="Blog"><FaPenNib /></a>
                    <a href="https://topmate.io/nasiruddin_mohammed" target="_blank" rel="noopener noreferrer" title="Topmate"><FaGlobe /></a>
                </div>
            </div>

            <div className="sidebar-footer">
                <p>© 2026 Md Naseer Khan</p>
            </div>
        </aside>
    );
};

export default Sidebar;
