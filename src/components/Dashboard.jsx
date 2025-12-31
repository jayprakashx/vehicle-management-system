import React, { useState } from 'react';

const Dashboard = ({ 
    vehicles, 
    handleExitVehicle, 
    handleDeleteVehicle, 
    navigate,
    searchTerm,
    filterStatus,
    handleSearchChange,
    handleStatusChange,
    fetchVehicles 
}) => {
    
    const [isRefreshing, setIsRefreshing] = useState(false);
    
    const formatTime = (isoString) => {
        if (!isoString) return 'N/A';
        const date = new Date(isoString);
        return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) + ', ' + 
               date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    };

    const today = new Date().toISOString().slice(0, 10);

    const insideCount = vehicles.filter(
      v => v.status?.toLowerCase() === 'inside'
      ).length;

      const exitedTodayCount = vehicles.filter(v => {
      if (v.status?.toLowerCase() !== 'exited' || !v.exitTime) return false;

      const exitDate = new Date(v.exitTime).toISOString().slice(0, 10);
     return exitDate === today;
    }).length;


const totalCount = vehicles.length;


    const handleRefresh = () => {
        setIsRefreshing(true); 
        fetchVehicles(searchTerm, filterStatus);
        
        setTimeout(() => {
            setIsRefreshing(false);
        }, 500); 
    };

    const filteredVehicles = vehicles.filter(v => {
      const matchesStatus =
      filterStatus === 'all' ||
      v.status?.toLowerCase() === filterStatus;

     const matchesSearch =
      v.vehicleNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      v.ownerName?.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesStatus && matchesSearch;
      });



    const renderTableRows = () => {
        if (filteredVehicles.length === 0) {
            const message = (searchTerm || filterStatus !== 'all') 
                ? 'No matching vehicles found for your current search or status filters.' 
                : 'No vehicle records found in the database. Add a new entry to begin.';
                
            return (
                <tr>
                    <td colSpan="6" className="text-center" style={{ textAlign: 'center', color: 'var(--gray-500)', padding: '20px' }}>
                        {message}
                    </td>
                </tr>
            );
        }

        return filteredVehicles.map(v => {
            
            

            const isInside = v.status?.toLowerCase() === 'inside';
            const statusText = isInside ? 'INSIDE' : 'EXITED';
            const statusClass = isInside ? 'inside' : 'exited';

            
            let actionsHTML = '';
            
            if (v.status?.toLowerCase() === 'inside') {

                actionsHTML = (
                    <button className="btn-action exit" onClick={() => handleExitVehicle(v._id)}>
                        <i className="fas fa-sign-out-alt"></i> Exit
                    </button>
                );
            } else {
                // --- THIS SECTION IS NOW CORRECTED AND COMPLETE ---
                actionsHTML = (
                    <button className="btn-action delete" onClick={() => handleDeleteVehicle(v._id)}>
                        <i className="fas fa-trash-alt"></i> Delete
                    </button>
                );
            }

            return (
                <tr key={v._id}>
                    <td>
                        <strong>{v.vehicleNumber}</strong>
                        <br />
                        <small style={{ color: "var(--gray-500)" }}>{v.purpose || "N/A"}</small>
                    </td>
                    <td>{v.ownerName}</td>
                    <td>{v.contact || "N/A"}</td>
                    <td>{formatTime(v.entryTime || v.entryTimestamp)}</td>
                    <td>
                        <span className={`status-badge ${statusClass}`}>
                            {statusText}
                        </span>
                    </td>
                    <td>
                        <div className="action-buttons">
                            {actionsHTML}
                        </div>
                    </td>
                </tr>
            );
        });
    };
    
    return (
        <div className="page-content active"> 
            
            {/* STAT CARDS SECTION */}
            <div className="stats-cards">
                <div className="stat-card">
                    <div className="stat-icon total"><i className="fas fa-car"></i></div>
                    <div className="stat-info">
                        <h3>{totalCount}</h3>
                        <p>Total Vehicles (Filtered)</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon inside"><i className="fas fa-parking"></i></div>
                    <div className="stat-info">
                        <h3>{insideCount}</h3>
                        <p>Inside Premises (Filtered)</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon exited"><i className="fas fa-route"></i></div>
                    <div className="stat-info">
                        <h3>{exitedTodayCount}</h3>
                        <p>Exited Today (Filtered)</p>
                    </div>
                </div>
            </div>
            
            <div className="table-header">
                <h2>Vehicle Records</h2>
                <div className="table-actions">
                    <div className="filter-controls" style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        {/* Status Filter Dropdown */}
                        <select 
                            className="form-control" 
                            value={filterStatus}
                            onChange={(e) => handleStatusChange(e.target.value)}
                            style={{ padding: '10px', borderRadius: '5px', border: '1px solid var(--gray-300)' }}
                        >
                            <option value="all">Status: All Records</option>
                            <option value="inside">Status: Inside</option>
                            <option value="exited">Status: Exited</option>
                        </select>
                        
                        {/* Search Input */}
                        <input 
                            type="text" 
                            placeholder="Search Owner" 
                            value={searchTerm}
                            onChange={(e) => handleSearchChange(e.target.value)}
                            style={{ padding: '10px', borderRadius: '5px', border: '1px solid var(--gray-300)', width: '250px' }}
                        />
                    </div>
                    
                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button id="refreshTable" className="btn-secondary" onClick={handleRefresh} disabled={isRefreshing}>
                            {isRefreshing ? (
                                 <i className="fas fa-sync-alt fa-spin"></i>
                            ) : (
                                <i className="fas fa-sync-alt"></i>
                            )}
                            {isRefreshing ? ' Refreshing...' : ' Refresh'}
                        </button>
                        <button id="addQuickBtn" className="btn-primary" onClick={() => navigate('addVehicle')}>
                            <i className="fas fa-plus"></i> Quick Add
                        </button>
                    </div>
                </div>
            </div>
            
            {/* TABLE RENDERED HERE */}
            <div className="table-container">
                <table id="vehicleTable">
                    <thead>
                        <tr>
                            <th>Vehicle Number</th>
                            <th>Owner Name</th>
                            <th>Contact Number</th> 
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
        </div>
    );
};

export default Dashboard;

