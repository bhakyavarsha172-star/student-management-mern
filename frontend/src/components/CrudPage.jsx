import { useEffect, useState } from 'react';
import API from '../api/axios';

function CrudPage({ title, endpoint, fields }) {

    const emptyForm = () =>
        Object.fromEntries(fields.map(f => [f.name, '']));

    const [form, setForm] = useState(emptyForm);
    const [records, setRecords] = useState([]);
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState(false);

    // READ - GET ALL
    const getData = async () => {
        try {
            const res = await API.get(endpoint);
            setRecords(res.data.data);
        } catch (err) {
            setError(true);
            setMessage(err.response?.data?.message || err.message);
        }
    };

    useEffect(() => {
        getData();
    }, [endpoint]);

    // INPUT CHANGE
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // CREATE AND UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = { ...form };

            fields.forEach(field => {
                if (field.type === 'number' &&
                    data[field.name] !== '') {
                    data[field.name] = Number(data[field.name]);
                }
            });

            if (editId) {
                await API.put(`${endpoint}/${editId}`, data);
                setMessage(`${title} updated successfully`);
            } else {
                await API.post(endpoint, data);
                setMessage(`${title} added successfully`);
            }

            setError(false);
            setForm(emptyForm());
            setEditId(null);
            setSearch('');

            await getData();

        } catch (err) {
            setError(true);
            setMessage(err.response?.data?.message || err.message);
        }
    };

    // MODIFY - EDIT
    const handleEdit = (record) => {
        const values = {};

        fields.forEach(field => {
            values[field.name] = record[field.name] ?? '';
        });

        setForm(values);
        setEditId(record._id);
        setError(false);
        setMessage('Modify the details and click Update');

        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // DELETE
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete?')) {
            return;
        }

        try {
            await API.delete(`${endpoint}/${id}`);

            setMessage(`${title} deleted successfully`);
            setError(false);

            if (editId === id) {
                setEditId(null);
                setForm(emptyForm());
            }

            await getData();

        } catch (err) {
            setError(true);
            setMessage(err.response?.data?.message || err.message);
        }
    };

    // SEARCH
    const filteredRecords = records.filter(record =>
        fields.some(field =>
            String(record[field.name] ?? '')
                .toLowerCase()
                .includes(search.toLowerCase().trim())
        )
    );

    // CANCEL EDIT
    const handleCancel = () => {
        setForm(emptyForm());
        setEditId(null);
        setMessage('');
        setError(false);
    };

    return (
        <div className="page">

            <h2>{title} Management</h2>

            <form onSubmit={handleSubmit}>

                <div className="form-grid">
                    {fields.map(field => (
                        <div key={field.name}>

                            <label>{field.label}</label>

                            <input
                                type={field.type || 'text'}
                                name={field.name}
                                value={form[field.name] ?? ''}
                                placeholder={`Enter ${field.label}`}
                                onChange={handleChange}
                                required
                            />

                        </div>
                    ))}
                </div>

                <button type="submit">
                    {editId ? 'Update' : 'Add'} {title}
                </button>

                {editId && (
                    <button
                        type="button"
                        className="cancel"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                )}

            </form>

            <p className={error ? 'error' : 'success'}>
                {message}
            </p>

            <hr />

            <h3>All {title} Records</h3>

            {/* SEARCH BOX */}
            <input
                type="text"
                className="search-box"
                placeholder={`Search ${title}...`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <p>Total Records: {filteredRecords.length}</p>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>S.No</th>

                            {fields.map(field => (
                                <th key={field.name}>
                                    {field.label}
                                </th>
                            ))}

                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredRecords.map((record, index) => (
                            <tr key={record._id}>

                                <td>{index + 1}</td>

                                {fields.map(field => (
                                    <td key={field.name}>
                                        {record[field.name]}
                                    </td>
                                ))}

                                <td>
                                    <button
                                        className="edit"
                                        onClick={() => handleEdit(record)}
                                    >
                                        Modify
                                    </button>

                                    <button
                                        className="delete"
                                        onClick={() =>
                                            handleDelete(record._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredRecords.length === 0 && (
                    <p>No records found.</p>
                )}
            </div>

        </div>
    );
}

export default CrudPage;