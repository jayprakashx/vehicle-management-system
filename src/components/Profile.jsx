import React, { useState } from 'react';

const Profile = ({ currentUser, handleUpdateProfile, navigate }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState(currentUser || {});

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "contact") {
            // Allow user to type/delete freely. 
            // We only restrict characters that aren't numbers, spaces, or '+'
            const cleaned = value.replace(/[^\d+ ]/g, '');
            if (cleaned.length <= 16) {
                setFormData({ ...formData, [name]: cleaned });
            }
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSave = (e) => {
        e.preventDefault();

        // 1. Remove everything except numbers to count the digits 
        const numericContact = formData.contact.replace(/\D/g, '');
        
        // 2. LOGIC:
        // If the number starts with 91, it MUST be exactly 12 digits (91 + 10 digits)
        // If it doesn't start with 91, it MUST be exactly 10 digits
        const has91 = numericContact.startsWith('91');
        const isValid = (has91 && numericContact.length === 12) || (!has91 && numericContact.length === 10);

        if (!isValid) {
            // This stops the "automatic adding" and shows the error instead
            alert("❌ Error: Please enter a valid 10-digit mobile number.");
            return;
        }

        // 3. ONLY format for the database once we know it is valid 
        const finalDigits = has91 ? numericContact.slice(2) : numericContact;
        const formattedNumber = `+91 ${finalDigits}`;

        const updatedData = { ...formData, contact: formattedNumber };

        if (handleUpdateProfile(updatedData)) {
            setIsEditing(false);
            setFormData(updatedData); 
        }
    };

    const handleBack = () => {
        navigate('dashboard');
    };

    if (!currentUser) {
        return <div className="page-content active">Loading user profile... [cite: 110]</div>;
    }

    const getInitials = (name) => {
        if (!name) return 'AU';
        const parts = name.split(' ');
        if (parts.length > 1) {
            return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
        }
        return parts[0][0].toUpperCase();
    };

    return (
        <div className="page-content active">
            <button 
                className="back-button" 
                onClick={handleBack}
                style={{
                    background: 'none',
                    border: 'none',
                    fontSize: '1.5em',
                    cursor: 'pointer',
                    marginBottom: '20px',
                    color: '#333'
                }}
            >
                <i className="fas fa-arrow-left"></i> Back to Dashboard
            </button>
            
            <div className="form-container">
                <div className="profile-header-display" style={profileHeaderStyles.header}>
                    <div className="profile-avatar" style={profileHeaderStyles.avatar}>
                        {getInitials(currentUser.name)}
                    </div>
                    <div className="profile-details-summary" style={profileHeaderStyles.details}>
                        <h2 style={{margin: '0'}}>{currentUser.name} [cite: 110]</h2>
                        <p style={{margin: '5px 0 0', color: '#666'}}>{currentUser.role} | {currentUser.department} [cite: 110]</p>
                    </div>
                </div>

                <form id="profileForm" onSubmit={handleSave}>
                    <p className="form-description">
                        View and update your personal and administrative details.
                    </p>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name || ''}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="role">Role / Designation</label>
                            <input
                                type="text"
                                id="role"
                                name="role"
                                value={formData.role || ''}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="empId">Employee ID</label>
                            <input
                                type="text"
                                id="empId"
                                name="empId"
                                value={formData.empId || ''}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="department">Department</label>
                            <input
                                type="text"
                                id="department"
                                name="department"
                                value={formData.department || ''}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                    </div>
                    
                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email || ''}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="contact">Contact Number</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                placeholder="+91 9876543210"
                                value={formData.contact || ''}
                                onChange={handleChange}
                                disabled={!isEditing}
                            />
                        </div>
                    </div>

                    <div className="form-actions profile-actions">
                        {!isEditing ? (
                            <button 
                                type="button" 
                                className="btn-primary" 
                                onClick={() => setIsEditing(true)}
                            >
                                <i className="fas fa-edit"></i> Edit Profile
                            </button>
                        ) : (
                            <>
                                <button 
                                    type="button" 
                                    className="btn-secondary" 
                                    onClick={() => {
                                        setIsEditing(false);
                                        setFormData(currentUser);
                                    }}
                                >
                                    Cancel
                                </button>
                                <button type="submit" className="btn-success">
                                    <i className="fas fa-save"></i> Save Changes
                                </button>
                            </>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

const profileHeaderStyles = {
    header: {
        display: 'flex',
        alignItems: 'center',
        marginBottom: '30px',
        paddingBottom: '20px',
        borderBottom: '1px solid #eee',
        paddingLeft: '10px'
    },
    avatar: {
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        backgroundColor: '#007bff',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '24px',
        fontWeight: 'bold',
        marginRight: '15px',
    },
    details: {}
};

export default Profile;