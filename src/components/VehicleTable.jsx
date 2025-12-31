import React from 'react';


const formatTime = (isoString) => {
    if (!isoString) return 'N/A';
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ', ' + 
           date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
};

const VehicleTable = ({ vehicles, handleExitVehicle, handleDeleteVehicle }) => {

    
    const sortedVehicles = vehicles.slice().sort((a, b) => new Date(b.entryTime) - new Date(a.entryTime));

    
    const renderTableRows = () => {
        if (sortedVehicles.length === 0) {
            return (
                <tr>
                    <td colSpan="5" className="text-center" style={{ textAlign: 'center', color: 'var(--gray-500)', padding: '20px' }}>
                        No vehicle records found. Add a new entry to begin.
                    </td>
                </tr>
            );
        }

        return sortedVehicles.map(v => {
            const statusClass = v.status;
            let actionsHTML;
            
            if (v.status === 'inside') {
                actionsHTML = (
                    <button className="btn-action exit" onClick={() => handleExitVehicle(v._id)}>
                        <i className="fas fa-sign-out-alt"></i> Exit
                    </button>
                );
            } else {
                actionsHTML = (
                    <button className="btn-action delete" onClick={() => handleDeleteVehicle(v._id)}>
                        <i className="fas fa-trash-alt"></i> Delete
                    </button>
                );
            }

            return (
                <tr key={v._id}>
                    <td><strong>{v.vehicleNumber}</strong><br /><small style={{ color: 'var(--gray-500)' }}>{v.purpose}</small></td>
                    <td>{v.ownerName}</td>
                    <td>{formatTime(v.entryTime)}</td>
                    <td><span className={`status-badge ${statusClass}`}>{v.status.toUpperCase()}</span></td>
                    <td><div className="action-buttons">{actionsHTML}</div></td>
                </tr>
            );
        });
    };

    return (
        <div className="table-container">
            <table id="vehicleTable">
                <thead>
                    <tr>
                        <th>Vehicle Number</th>
                        <th>Owner Name</th>
                        <th>Entry Time</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="vehicleTableBody">
                    {renderTableRows()}
                </tbody>
            </table>
        </div>
    );
};

export default VehicleTable;