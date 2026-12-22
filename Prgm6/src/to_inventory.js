import { useState, useEffect } from 'react';
import axios from 'axios';

function DisplayInventory() {
    const [res, setres] = useState([]);

    const resp = async () => {
        const response = await axios.get("http://localhost:8000");
        setres(response.data);
    };

    useEffect(() => { resp(); }, []);

    return (
        <div className="card">
            <h1>Inventory Management</h1>
            <table>
                <thead>
                    <tr>
                        <th>ID</th><th>Name</th><th>Qty</th><th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    {res.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.prodname}</td>
                            {/* quantity below 5 is shown in red */}
                            <td className={item.qty < 5 ? "low-stock" : ""}>{item.qty}</td>
                            <td>{item.price}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function AddInventory() {
    const [id, setId] = useState('');
    const [name, setName] = useState('');
    const [qty, setQty] = useState('');
    const [price, setPrice] = useState('');

    const SubmitEvent = async () => {
        await axios.post("http://localhost:8000/add",
            { id: Number(id), prodname: name, qty: Number(qty), price: Number(price) });
        window.location.reload();
    };

    return (
        <div className="card">
            <h1>Add Inventory</h1>
            <div className="form-row">
                <label>ID</label>
                <input type="number" onChange={e => setId(e.target.value)} />
            </div>
            <div className="form-row">
                <label>Name</label>
                <input onChange={e => setName(e.target.value)} />
            </div>
            <div className="form-row">
                <label>Qty</label>
                <input type="number" onChange={e => setQty(e.target.value)} />
            </div>
            <div className="form-row">
                <label>Price</label>
                <input type="number" onChange={e => setPrice(e.target.value)} />
            </div>
            <button onClick={SubmitEvent}>Submit</button>
        </div>
    );
}

export { DisplayInventory, AddInventory };
