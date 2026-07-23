import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [student, setStudent] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    };

    const login = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:3005/login",
                student
            );

            alert(res.data.message);

            // Store logged-in student details
            sessionStorage.setItem("studentId", res.data.student.id);
            sessionStorage.setItem("studentName", res.data.student.name);
            sessionStorage.setItem("studentEmail", res.data.student.email);

            // Go to Book List page
            navigate("/booklist");

        } catch (err) {

            alert(err.response?.data?.message || "Login Failed");

        }

    };

    return (

        <div className="container">

            <form className="form" onSubmit={login}>

                <h2>Student Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={student.password}
                    onChange={handleChange}
                    required
                />

                <br /><br />

                <button type="submit">
                    Login
                </button>

                <br /><br />

                <p>
                    <Link to="/register">Register</Link>
                </p>

            </form>

        </div>

    );

}

export default Login;