import React, { useEffect, useState } from "react";
import axios from "axios";
import "./GetEmployee.css";

function GetEmployee() {

    const [employees, setEmployees] = useState([]);
    const [editId, setEditId] = useState(null);

    const [editData, setEditData] = useState({
        name: "",
        age: "",
        city: "",
        salary: ""
    });

    // GET employees
    const fetchEmployees = async () => {
        try {
            const res = await axios.get("https://employee-list-backened.onrender.com/emp/get");
            setEmployees(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    // DELETE employee
    const deleteEmployee = async (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            try {
                await axios.delete(`https://employee-list-backened.onrender.com/emp/delete/${id}`);
                fetchEmployees();
            } catch (err) {
                console.error(err);
            }
        }
    };

    // EDIT click
    const handleEdit = (emp) => {
        setEditId(emp._id);
        setEditData({
            name: emp.name,
            age: emp.age,
            city: emp.city,
            salary: emp.salary
        });
    };

    // UPDATE employee
    const updateEmployee = async (id) => {
        try {
            await axios.put(`https://employee-list-backened.onrender.com/emp/update/${id}`, editData);
            setEditId(null);
            fetchEmployees();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="emp-list-container">
            <h2>Employee List</h2>

            <table className="emp-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {employees.map((emp) => (
                        <tr key={emp._id}>
                            {editId === emp._id ? (
                                <>
                                    <td>
                                        <input
                                            value={editData.name}
                                            onChange={(e) =>
                                                setEditData({ ...editData, name: e.target.value })
                                            }
                                        />
                                    </td>
                                    <td>
                                        <input
                                            value={editData.age}
                                            onChange={(e) =>
                                                setEditData({ ...editData, age: e.target.value })
                                            }
                                        />
                                    </td>
                                    <td>
                                        <input
                                            value={editData.city}
                                            onChange={(e) =>
                                                setEditData({ ...editData, city: e.target.value })
                                            }
                                        />
                                    </td>
                                    <td>
                                        <input
                                            value={editData.salary}
                                            onChange={(e) =>
                                                setEditData({ ...editData, salary: e.target.value })
                                            }
                                        />
                                    </td>
                                    <td>
                                        <button className="btn save" onClick={() => updateEmployee(emp._id)}>
                                            Save
                                        </button>
                                        <button className="btn cancel" onClick={() => setEditId(null)}>
                                            Cancel
                                        </button>
                                    </td>
                                </>
                            ) : (
                                <>
                                    <td>{emp.name}</td>
                                    <td>{emp.age}</td>
                                    <td>{emp.city}</td>
                                    <td>{emp.salary}</td>
                                    <td>
                                        <button className="btn edit" onClick={() => handleEdit(emp)}>
                                            Edit
                                        </button>
                                        <button
                                            className="btn delete"
                                            onClick={() => deleteEmployee(emp._id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default GetEmployee;
