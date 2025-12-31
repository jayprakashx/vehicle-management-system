import React from 'react';

// *** IMPORT FIX: Using the exact file name found in your assets folder ***
import JSL_Logo from '../assets/jsl-logo.png'; 

const Sidebar = ({ navigate, handleLogout, currentUser, currentPage }) => {
    
    const pagesMap = {
        'dashboard': { id: 'navDashboard' },
        'addVehicle': { id: 'navAddVehicle' },
        'profile': { id: 'navProfile' }
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="logo">
                    {/* Display the JSL Logo */}
                    <img src={JSL_Logo} alt="JSL Official Logo" /> 
                </div>
                <p className="company-name">Vehicle Management System</p>
            </div>
            
            <nav className="sidebar-nav">
                <ul>
                    {Object.keys(pagesMap).map(pageId => (
                         <li key={pageId}>
                            <a 
                                href="#" 
                                onClick={() => navigate(pageId)} 
                                id={pagesMap[pageId].id} 
                                className={`nav-link ${currentPage === pageId ? 'active' : ''}`}
                            >
                                <i className={`fas fa-${pageId === 'dashboard' ? 'tachometer-alt' : pageId === 'addVehicle' ? 'truck' : 'user'}`}></i>
                                <span>{pageId.charAt(0).toUpperCase() + pageId.slice(1).replace('Vehicle', ' Vehicle')}</span>
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
            
            <div className="sidebar-footer">
                <div className="user-info-sidebar">
                    <i className="fas fa-user-circle"></i>
                    <span id="sidebarUserName">{currentUser ? currentUser.name.split(' ')[0] : 'Admin'}</span>
                </div>
                <button onClick={handleLogout} id="logoutBtn" className="btn-logout">
                    <i className="fas fa-sign-out-alt"></i> Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;