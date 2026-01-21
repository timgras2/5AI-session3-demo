import { useState } from 'react';

export default function OrderForm({ onCancel }) {
    const [customer, setCustomer] = useState('');
    const [showCustomerModal, setShowCustomerModal] = useState(false);
    const [lines, setLines] = useState([{ id: 1, item: '', qty: 1, price: 0 }]);
    const [isSaved, setIsSaved] = useState(false);

    // Friction: Customer modal required to select customer
    const handleCustomerSearch = () => {
        setShowCustomerModal(true);
    };

    const selectCustomer = (name) => {
        setCustomer(name);
        setShowCustomerModal(false);
    };

    const addLine = () => {
        setLines([...lines, { id: Date.now(), item: '', qty: 1, price: 0 }]);
    };

    const handleLineChange = (id, field, value) => {
        setLines(lines.map(l => l.id === id ? { ...l, [field]: value } : l));
    };

    const handleSave = () => {
        if (!customer) {
            alert('Error: Customer ID is required.');
            return;
        }
        // Simulate API delay
        setTimeout(() => {
            setIsSaved(true);
        }, 1000);
    };

    if (isSaved) {
        return (
            <div style={{ padding: '20px', textAlign: 'center' }}>
                <h2>Success</h2>
                <p>Order #99283 has been created successfully.</p>
                <button className="legacy-btn" onClick={onCancel}>Close</button>
            </div>
        );
    }

    return (
        <div style={{ padding: '10px', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '20px', marginBottom: '10px', borderBottom: '1px solid white', paddingBottom: '10px' }}>
                <div style={{ width: '300px' }}>
                    <label>Customer ID:</label>
                    <div style={{ display: 'flex' }}>
                        <input type="text" value={customer} readOnly style={{ flex: 1, backgroundColor: '#eee' }} />
                        <button className="legacy-btn" onClick={handleCustomerSearch}>?</button>
                    </div>
                </div>
                <div>
                    <label>Order Date:</label>
                    <input type="date" defaultValue={new Date().toISOString().split('T')[0]} />
                </div>
                <div>
                    <label>Prioriry:</label>
                    <select>
                        <option>Normal</option>
                        <option>High</option>
                        <option>Critical</option>
                    </select>
                </div>
            </div>

            {/* Lines Grid */}
            <div style={{ flex: 1, border: '2px solid #404040', background: 'white', overflow: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px' }}>
                    <thead>
                        <tr style={{ background: '#d4d0c8' }}>
                            <th style={{ border: '1px solid gray', textAlign: 'left' }}>Item #</th>
                            <th style={{ border: '1px solid gray', textAlign: 'left' }}>Description</th>
                            <th style={{ border: '1px solid gray', textAlign: 'right' }}>Qty</th>
                            <th style={{ border: '1px solid gray', textAlign: 'right' }}>Unit Price</th>
                            <th style={{ border: '1px solid gray', textAlign: 'right' }}>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lines.map((line, idx) => (
                            <tr key={line.id}>
                                <td style={{ border: '1px solid #ccc' }}>
                                    <input type="text" style={{ width: '100%', border: 'none' }} value={line.item} onChange={(e) => handleLineChange(line.id, 'item', e.target.value)} />
                                </td>
                                <td style={{ border: '1px solid #ccc' }}>
                                    <input type="text" style={{ width: '100%', border: 'none' }} value={line.description || ''} onChange={(e) => handleLineChange(line.id, 'description', e.target.value)} />
                                </td>
                                <td style={{ border: '1px solid #ccc' }}>
                                    <input type="number" style={{ width: '100%', border: 'none', textAlign: 'right' }} value={line.qty} onChange={(e) => handleLineChange(line.id, 'qty', e.target.value)} />
                                </td>
                                <td style={{ border: '1px solid #ccc' }}>
                                    <input type="number" style={{ width: '100%', border: 'none', textAlign: 'right' }} value={line.price} onChange={(e) => handleLineChange(line.id, 'price', e.target.value)} />
                                </td>
                                <td style={{ border: '1px solid #ccc', textAlign: 'right', paddingRight: '2px' }}>
                                    {(line.qty * line.price).toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div style={{ marginTop: '5px' }}>
                <button className="legacy-btn" onClick={addLine}>+ Add Line</button>
            </div>

            <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button className="legacy-btn" disabled>Validate</button>
                <button className="legacy-btn" onClick={handleSave}>Save Order</button>
                <button className="legacy-btn" onClick={onCancel}>Cancel</button>
            </div>

            {/* Modal for Customer Search */}
            {showCustomerModal && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.2)', display: 'flex', justifyContent: 'center', alignItems: 'center'
                }}>
                    <div className="window" style={{ width: '300px', height: '300px' }}>
                        <div className="title-bar">
                            <span className="title-bar-text">Find Customer</span>
                            <button onClick={() => setShowCustomerModal(false)}>X</button>
                        </div>
                        <div style={{ padding: '10px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <label>Search Name:</label>
                            <div style={{ display: 'flex' }}>
                                <input type="text" style={{ flex: 1 }} autoFocus />
                                <button className="legacy-btn">Find</button>
                            </div>
                            <div style={{ flex: 1, border: '2px solid #404040', background: 'white', marginTop: '10px', overflow: 'auto' }}>
                                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                    {['Globex Corp', 'Acme Inc', 'Soylent Corp', 'Umbrella Corp'].map(c => (
                                        <li key={c}
                                            onClick={() => selectCustomer(c)}
                                            style={{ cursor: 'pointer', padding: '2px', borderBottom: '1px dotted #ccc' }}
                                            onMouseOver={(e) => { e.currentTarget.style.background = 'blue'; e.currentTarget.style.color = 'white' }}
                                            onMouseOut={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'black' }}
                                        >
                                            {c}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div style={{ marginTop: '10px', textAlign: 'right' }}>
                                <button className="legacy-btn" onClick={() => setShowCustomerModal(false)}>Cancel</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
