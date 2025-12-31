import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from './components/Sidebar.jsx';
import Dashboard from './components/Dashboard.jsx';
import AddVehicle from './components/AddVehicle.jsx';
import Profile from './components/Profile.jsx';
import Login from './components/Login.jsx';

// Configuration: API Base URL (Must match the running backend server on port 5000)
const API_BASE_URL = 'http://127.0.0.1:5000/api/vehicles';
                                          
const App = () => {
    // --- State Management ---
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [vehicles, setVehicles] = useState([]);
    const [currentUser, setCurrentUser] = useState(null);
    const [currentTime, setCurrentTime] = useState(new Date());
    
    // Search & Filter State
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    // Clock Timer
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // --- Data Fetching Logic ---
    const fetchVehicles = async (search = searchTerm, status = filterStatus) => {
    try {
        const queryParams = new URLSearchParams();

        if (search) queryParams.append('search', search);
        if (status && status !== 'all') queryParams.append('status', status);

        const response = await axios.get(`${API_BASE_URL}?${queryParams.toString()}`);
         setVehicles(response.data);

    } catch (error) {
        console.error("Could not fetch vehicles:", error);
    }
};

    
    // --- Handlers ---

    const handleLogin = (username, password) => {
        // Simple client-side login for demonstration
        if (username && password) {
            setIsAuthenticated(true);
            setCurrentPage('dashboard');
            // Load data immediately after login
            fetchVehicles('', 'all'); 
            return true;
        }
        return false;
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentPage('login');
    };

    const navigate = (page) => {
        setCurrentPage(page);
    };

    // --- MAIN CRUD OPERATIONS ---

    // 1. Add Vehicle (Fixed communication logic)
    const handleAddVehicle = async (newEntryData) => {
        try {
            await axios.post(API_BASE_URL, newEntryData);
            await fetchVehicles(); 
            navigate('dashboard'); 
            return true;

        } catch (error) {
            console.error("Error adding vehicle:", error);
            // Correctly read the specific server error message or use a generic one
            const errMsg = error.response?.data?.message || "Could not connect to the backend server.";
            
            alert(`Failed to log vehicle entry: ${errMsg}`);
            return false;
        }
    };

    // 2. Exit Vehicle
    const handleExitVehicle = async (id) => {
    try {
        // Ensure the ID is being passed correctly to your Backend PUT route
        await axios.put( `http://127.0.0.1:5000/api/vehicles/exit/${id}`); 
        
        // Refresh the list using the current search and filter settings
        await fetchVehicles(searchTerm, filterStatus); 
        
        alert(`Vehicle marked as Exited successfully.`);
    } catch (error) {
        console.error("Error exiting vehicle:", error);
        alert("Status Update Failed: Check if the Backend server is running.");
    }
};

    // 3. Delete Vehicle
    const handleDeleteVehicle = async (id) => {
    if (window.confirm('Permanently delete this record?')) {
        try {
            await axios.delete(`${API_BASE_URL}/${id}`);
            
            // Remove the deleted vehicle from the screen immediately
            setVehicles(prevVehicles => prevVehicles.filter(v => v._id !== id));
            
            alert('Record deleted successfully.');
        } catch (error) {
            console.error("Error deleting vehicle:", error);
            alert("Delete failed.");
        }
    }
};
    
    // 4. Update Profile Handler (NEW LOGIC for Profile page)
    const handleUpdateProfile = (updatedProfileData) => {
        // 1. Update the state
        setCurrentUser(updatedProfileData);
        // 2. Save to local storage for persistence
        localStorage.setItem('vms_profile', JSON.stringify(updatedProfileData));
        alert('Profile updated successfully!');
        return true;
    };

    // --- Search & Filter Handlers ---
    const handleSearchChange = (newSearchTerm) => {
        setSearchTerm(newSearchTerm);
        fetchVehicles(newSearchTerm, filterStatus);
    };

    const handleStatusChange = (newStatus) => {
        setFilterStatus(newStatus);
        fetchVehicles(searchTerm, newStatus);
    };

    // --- Initial Load ---
    useEffect(() => {
        // Load user profile from localStorage or set a default
        const savedProfile = localStorage.getItem('vms_profile');
        if (savedProfile) {
            setCurrentUser(JSON.parse(savedProfile));
        } else {
            const defaultProfile = {
                name: 'Administrator User',
                role: 'System Administrator',
                email: 'admin.vms@jindalstainless.com',
                empId: 'JSL-ADM-001',
                department: 'Factory Operations',
                contact: '+91 98765 43210'
            };
            setCurrentUser(defaultProfile);
            localStorage.setItem('vms_profile', JSON.stringify(defaultProfile));
        }
        
    }, []); 


    // --- Page Rendering Logic ---
    const renderPage = () => {
        switch (currentPage) {
            case 'dashboard':
                return <Dashboard 
                            vehicles={vehicles} 
                            handleExitVehicle={handleExitVehicle} 
                            handleDeleteVehicle={handleDeleteVehicle}
                            navigate={navigate}
                            searchTerm={searchTerm}
                            filterStatus={filterStatus}
                            handleSearchChange={handleSearchChange}
                            handleStatusChange={handleStatusChange}
                            fetchVehicles={fetchVehicles} 
                        />;
            case 'addVehicle':
                return <AddVehicle handleAddVehicle={handleAddVehicle} navigate={navigate} />;
            case 'profile':
                return <Profile 
                            currentUser={currentUser} 
                            handleUpdateProfile={handleUpdateProfile} 
                            navigate={navigate} // <-- Passing navigate for the back button
                        />;
            default:
                return <Dashboard vehicles={vehicles} handleExitVehicle={handleExitVehicle} handleDeleteVehicle={handleDeleteVehicle} navigate={navigate} />;
        }
    };
    
    // Header Component
    const pagesMap = {
        'dashboard': { title: 'Dashboard', subtitle: 'Manage vehicle entries and exits' },
        'addVehicle': { title: 'Add Vehicle', subtitle: 'Log a new vehicle entering the facility' },
        'profile': { title: 'User Profile', subtitle: 'View and manage your account information' }
    };
    
    const pageInfo = pagesMap[currentPage] || pagesMap.dashboard;

    const MainHeader = () => (
        <header className="main-header">
            <div className="header-left">
                <h1 id="pageTitle">{pageInfo.title}</h1>
                <p id="pageSubtitle">{pageInfo.subtitle}</p>
            </div>
            
            <div className="header-right">
                <div className="current-time" id="currentTime">
                    {currentTime.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </div>
                <div className="user-info">
                    <i className="fas fa-user-circle"></i>
                    <span id="loggedInUser">{currentUser ? currentUser.name.split(' ')[0] : 'Admin'}</span>
                </div>
            </div>
        </header>
    );

    if (!isAuthenticated) {
        return (
            <div id="loginScreen" className="screen active">
                <Login handleLogin={handleLogin} />
            </div>
        );
    }

    return (
        <div id="appContainer" className="screen active">
            <Sidebar navigate={navigate} handleLogout={handleLogout} currentUser={currentUser} currentPage={currentPage} />
            
            <main className="main-content">
                <MainHeader />
                
                <div className="content-container">
                    {renderPage()}
                </div>
            </main>
        </div>
    );
};

export default App;