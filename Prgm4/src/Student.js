import React from 'react';

const studlist = [
    { slno: 1, name: 'Stud1', usn: 'RVCE1' },
    { slno: 2, name: 'Stud2', usn: 'RVCE2' }
];

class StudentsTable extends React.Component {
    render() {
        return (
            <table>
                <thead>
                    <tr><th>Sl No</th><th>Name</th><th>USN</th></tr>
                </thead>
                <tbody>
                    {this.props.list.length === 0 ? (
                        <tr><td colSpan="3" className="empty">Loading students...</td></tr>
                    ) : (
                        this.props.list.map(s => (
                            <tr key={s.slno}><td>{s.slno}</td><td>{s.name}</td><td>{s.usn}</td></tr>
                        ))
                    )}
                </tbody>
            </table>
        );
    }
}

class StudentAdd extends React.Component {
    handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target.elements;
        this.props.onAdd({ name: form.name.value, usn: form.usn.value });
        e.target.reset();
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit}>
                <input name="name" placeholder="Name" required />
                <input name="usn" placeholder="USN" required />
                <button>Add</button>
            </form>
        );
    }
}

class StudentListTable extends React.Component {
    state = { list: [] };

    componentDidMount() {
        // keep any student added before the initial list loads
        setTimeout(() => this.setState(prev => ({
            list: [...studlist, ...prev.list].map((s, i) => ({ ...s, slno: i + 1 }))
        })), 1000);
    }

    addStudent = (s) => {
        this.setState(prev => ({
            list: [...prev.list, { ...s, slno: prev.list.length + 1 }]
        }));
    };

    render() {
        return (
            <div className="container">
                <h1>Student List</h1>
                <StudentsTable list={this.state.list} />
                <h2>Add Student</h2>
                <StudentAdd onAdd={this.addStudent} />
            </div>
        );
    }
}

export default StudentListTable;
