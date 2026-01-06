import React, { useState } from "react";
import axios from "axios";
import "./Empadd.css";
import { useNavigate } from "react-router-dom";

function Empadd() {

    const [name, setname] = useState("");
    const [age, setage] = useState("");
    const [city, setcity] = useState("");
    const [salary, setsalary] = useState("");
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("https://employee-list-backened.onrender.com/emp/add", { name, age, city, salary });
            console.log(res.data);
            alert("Employee added successfully");
            navigate("/get-employee");


            setname("");
            setage("");
            setcity("");
            setsalary("");


        } catch (err) {
            console.error(err);
            alert("Error adding employee");
        }
    };

    return (
        <div className="emp-container">
            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit} className="emp-form">
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setname(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Age"
                    value={age}
                    onChange={(e) => setage(e.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="City"
                    value={city}
                    onChange={(e) => setcity(e.target.value)}
                    required
                />

                <input
                    type="number"
                    placeholder="Salary"
                    value={salary}
                    onChange={(e) => setsalary(e.target.value)}
                    required
                />

                <button type="submit">Add Employee</button>
            </form>
        </div>
    );


}

export default Empadd;
