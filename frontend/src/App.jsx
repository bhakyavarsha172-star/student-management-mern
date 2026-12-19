import { useState } from 'react';
import CrudPage from './components/CrudPage';
import './App.css';

const modules = [
    {
        title: 'Student',
        endpoint: '/students',
        fields: [
            { name: 'name', label: 'Student Name' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'age', label: 'Age', type: 'number' },
            { name: 'department', label: 'Department' }
        ]
    },

    {
        title: 'Parent',
        endpoint: '/parents',
        fields: [
            { name: 'parentName', label: 'Parent Name' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'phone', label: 'Phone' },
            { name: 'occupation', label: 'Occupation' },
            { name: 'address', label: 'Address' },
            { name: 'studentName', label: 'Student Name' },
            { name: 'relationship', label: 'Relationship' }
        ]
    },

    {
        title: 'Department',
        endpoint: '/departments',
        fields: [
            { name: 'departmentName', label: 'Department Name' },
            { name: 'departmentCode', label: 'Department Code' },
            { name: 'hod', label: 'HOD Name' },
            { name: 'staffCount', label: 'Staff Count', type: 'number' },
            { name: 'location', label: 'Location' }
        ]
    },

    {
        title: 'Staff',
        endpoint: '/staff',
        fields: [
            { name: 'staffName', label: 'Staff Name' },
            { name: 'email', label: 'Email', type: 'email' },
            { name: 'phone', label: 'Phone' },
            { name: 'department', label: 'Department' },
            { name: 'designation', label: 'Designation' },
            { name: 'salary', label: 'Salary', type: 'number' }
        ]
    }
];

function App() {

    const [active, setActive] = useState(0);
    const current = modules[active];

    return (
        <div className="app">

            <header className="header">
                <h1>College Management System</h1>
                <p>Student | Parent | Department | Staff</p>
            </header>

            <nav className="navbar">
                {modules.map((item, index) => (
                    <button
                        key={item.endpoint}
                        className={active === index ? 'active' : ''}
                        onClick={() => setActive(index)}
                    >
                        {item.title}
                    </button>
                ))}
            </nav>

            <CrudPage
                key={current.endpoint}
                title={current.title}
                endpoint={current.endpoint}
                fields={current.fields}
            />

        </div>
    );
}

export default App;