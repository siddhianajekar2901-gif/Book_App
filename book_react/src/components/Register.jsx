import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [errors, setErrors] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });

        setErrors({
            ...errors,
            [e.target.name]: ""
        });

    };

    const validate = () => {

        let error = {};

        // Name Validation
        if (student.name.trim() === "") {
            error.name = "Name is required";
        }

        // Email Validation
        if (student.email.trim() === "") {
            error.email = "Email is required";
        }
        else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(student.email)
        ) {
            error.email = "Enter a valid email";
        }

        // Password Validation
        if (student.password.trim() === "") {
            error.password = "Password is required";
        }
        else if (student.password.length < 6) {
            error.password = "Password must be at least 6 characters";
        }

        setErrors(error);

        return Object.keys(error).length === 0;
    };

    const register = async (e) => {

        e.preventDefault();

        if (!validate()) {
            return;
        }

        try {

            const res = await axios.post(
                "http://localhost:3005/register",
                student
            );

            alert(res.data.message);

            navigate("/login");

        }
        catch (err) {

            alert(err.response?.data?.message || "Registration Failed");

        }

    };

    return (

        <div className="container">

            <form className="form" onSubmit={register}>

                <h2>Student Registration</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    value={student.name}
                    onChange={handleChange}
                />

                <p style={{ color: "red"}}>
                    {errors.name}
                </p>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={student.email}
                    onChange={handleChange}
                />

                <p style={{ color: "red" }}>
                    {errors.email}
                </p>

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={student.password}
                    onChange={handleChange}
                />

                <p style={{ color: "red"}}>
                    {errors.password}
                </p>

                <button type="submit">
                    Register
                </button>

                <br />
                <br />

                <p>
                    <Link to="/login"> Login</Link>
                </p>

            </form>

        </div>

    );

}

export default Register;