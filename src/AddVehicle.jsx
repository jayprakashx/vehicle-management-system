import React, { useState } from 'react';

const AddVehicle = ({ handleAddVehicle, navigate }) => {
    const [formData, setFormData] = useState({
        vehicleNumber: '',
        ownerName: '',
        purpose: 'Raw Material Delivery', // Default value
        contact: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "contact") {
            // Allow only numbers and '+' while typing
            const cleaned = value.replace(/[^\d+ ]/g, '');
            // Limit length to prevent overflow
            if (cleaned.length <= 16) {
                setFormData({ ...formData, [name]: cleaned });
            }
        } else {
            setFormData({
                ...formData,
                [name]: value,
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // 1. Basic Required Field Check
        if (!formData.vehicleNumber.trim() || !formData.ownerName.trim() || !formData.purpose) {
            alert("Vehicle Number, Owner Name, and Purpose are required.");
            return;
        }

        // 2. Contact Number Validation Logic
        const numericContact = formData.contact.replace(/\D/g, '');
        
        // Validation: If contact is provided, it must be exactly 10 digits 
        // (or 12 if they included '91')
        if (numericContact.length > 0) {
            const has91 = numericContact.startsWith('91');
            const isValid = (has91 && numericContact.length === 12) || (!has91 && numericContact.length === 10);

            if (!isValid) {
                alert("❌ Error: Please enter a valid 10-digit mobile number.");
                return;
            }

            // Format it to +91 XXXXXXXXXX before sending to backend
            const finalDigits = has91 ? numericContact.slice(2) : numericContact;
            formData.contact = `+91 ${finalDigits}`;
        }

        // Call the handler passed down from App.jsx
        const success = await handleAddVehicle(formData);
        
        if (success) {
            alert("New Vehicle Entry successfully logged!");
            // The navigation is usually handled in App.jsx, but safety check:
            navigate('dashboard');
        }
    };
    
    const handleCancel = () => {
        navigate('dashboard');
    };

    return (
        <div className="page-content active">
            <div className="form-container">
                <form id="addVehicleForm" onSubmit={handleSubmit}>
                    <p className="form-description">
                        Please enter the details for the vehicle entering the facility.
                    </p>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="vehicleNumber">Vehicle Number *</label>
                            <input
                                type="text"
                                id="vehicleNumber"
                                name="vehicleNumber"
                                value={formData.vehicleNumber}
                                onChange={handleChange}
                                placeholder="e.g., MH12AB3456"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="ownerName">Owner/Driver Name *</label>
                            <input
                                type="text"
                                id="ownerName"
                                name="ownerName"
                                value={formData.ownerName}
                                onChange={handleChange}
                                placeholder="Enter full name"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label htmlFor="purpose">Purpose of Visit *</label>
                            <select
                                id="purpose"
                                name="purpose"
                                value={formData.purpose}
                                onChange={handleChange}
                            >
                                <option value="Raw Material Delivery">Raw Material Delivery</option>
                                <option value="Finished Goods Dispatch">Finished Goods Dispatch</option>
                                <option value="Official Visit">Official Visit</option>
                                <option value="Contractor/Labour Transport">Contractor/Labour Transport</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="contact">Contact Number</label>
                            <input
                                type="text"
                                id="contact"
                                name="contact"
                                value={formData.contact}
                                onChange={handleChange}
                                placeholder="10-digit number (e.g., 9876543210)"
                            />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={handleCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="btn-primary">
                            <i className="fas fa-check"></i> Log Vehicle Entry
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddVehicle;