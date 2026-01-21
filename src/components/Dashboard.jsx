import { useState } from 'react';
import OrderForm from './OrderForm';

export default function Dashboard({ user, onLogout }) {
    const [activeModule, setActiveModule] = useState('welcome');

    const handleMenuClick = (module) => {
        setActiveModule(module);
    };

    return (
        <div className="window" style={{ width: '100vw', height: '100vh', border: 'none' }}>
            {/* Title Bar */}
            <div className="title-bar">
                <div className="title-bar-text">Globex ERP - [Main Menu]</div>
                <div className="title-bar-controls">
                    <span>User: {user}</span>
                    <button onClick={onLogout} style={{ marginLeft: '10px', background: 'transparent', border: 0, color: 'white', fontWeight: 'bold' }}>X</button>
                </div>
            </div>

            {/* Menu Bar */}
            <div className="menu-bar">
                <div className="menu-item">File</div>
                <div className="menu-item">Edit</div>
                <div className="menu-item">View</div>
                <div className="menu-item">Window</div>
                <div className="menu-item">Help</div>
            </div>

            {/* Main Body Split */}
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                {/* Sidebar */}
                <div className="sidebar bevel-down" style={{ width: '250px', backgroundColor: 'white', padding: '5px' }}>
                    <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>Globex Modules</div>
                    <div className="tree-node" onClick={() => handleMenuClick('welcome')}>Running Dashboard</div>

                    <div style={{ marginTop: '10px', fontWeight: 'bold', color: 'navy' }}>Sales & Distribution</div>
                    <div className="tree-node" onClick={() => handleMenuClick('create_order')}>📄 Create Purchase Order</div>
                    <div className="tree-node">📦 View Inventory</div>
                    <div className="tree-node">🚚 Shipping Status</div>

                    <div style={{ marginTop: '10px', fontWeight: 'bold', color: 'navy' }}>Finance</div>
                    <div className="tree-node">💰 General Ledger</div>
                    <div className="tree-node">🧾 AP/AR</div>
                </div>

                {/* MDI Area */}
                <div className="main-content">
                    {activeModule === 'welcome' && (
                        <div className="mdi-window" style={{ width: '400px', height: '300px', margin: '20px auto' }}>
                            <div className="title-bar">
                                <div className="title-bar-text">System Message</div>
                            </div>
                            <div style={{ padding: '20px', textAlign: 'center' }}>
                                <h3>Welcome to Globex ERP v4.2</h3>
                                <p>Please select a module from the sidebar.</p>
                                <hr />
                                <p>System Status: <span style={{ color: 'green' }}>OPTIMAL</span></p>
                                <img src="https://media.giphy.com/media/unQ3IJU2RG7XMjJKaf/giphy.gif" alt="chart" style={{ width: '100px', marginTop: '20px' }} />
                            </div>
                        </div>
                    )}

                    {activeModule === 'create_order' && (
                        <div className="mdi-window" style={{ width: '90%', height: '90%', margin: '0 auto' }}>
                            <div className="title-bar">
                                <div className="title-bar-text">Create Purchase Order - [New]</div>
                                <div className="title-bar-controls">
                                    <button onClick={() => setActiveModule('welcome')} style={{ background: 'transparent', border: 0, color: 'white' }}>X</button>
                                </div>
                            </div>
                            <div style={{ padding: '10px', flex: 1, overflow: 'auto', background: '#d4d0c8' }}>
                                <OrderForm onCancel={() => setActiveModule('welcome')} />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="status-bar">
                <span>Ready</span>
                <span style={{ marginLeft: '20px', borderLeft: '1px solid #999', paddingLeft: '5px' }}>NUM</span>
                <span style={{ borderLeft: '1px solid #999', paddingLeft: '5px' }}>CAPS</span>
            </div>
        </div>
    );
}
