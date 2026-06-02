import './App.css';

import axios from "axios";

import { useState } from "react";

import { useNavigate } from "react-router-dom";

function App() {

    const Login_URL = "http://localhost:8081/api/auth/login";

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async () => {
        try {
            const response =
                await axios.post(
                    Login_URL,
                    {
                        username,
                        password
                    }
                );

            localStorage.setItem(
                "token",
                response.data
            );

            if (username === "admin") {
                localStorage.setItem(
                    "role",
                    "ADMIN"
                );

            } else {
                localStorage.setItem(
                    "role",
                    "DOCTOR"
                );
            }

            alert("Login Success");

        } catch (error) {
            alert("Login Failed");
        }
    };

    const openPatients = () => {

        const role =
            localStorage.getItem("role");

        if (
            role === "ADMIN" ||
            role === "DOCTOR"
        ) {
            navigate("/patients");
        } else {
            alert("Access Denied");
        }
    };

    const openDoctors = () => {

        const role =
            localStorage.getItem("role");

        if (role === "ADMIN") {
            navigate("/doctors");
        } else {
            alert(
                "Only ADMIN can access Doctors"
            );
        }
    };

    return (

        <div className="container">
            <div
                className="
                row
                justify-content-center
                align-items-center
                vh-100
                "
            >
                <div className="col-md-4">
                    <div className="card shadow p-4">
                        <h2
                            className="
                            text-center
                            mb-4
                            text-primary
                            "
                        >
                            Hospital Login
                        </h2>
                        <div className="mb-3">
                            <label
                                className="form-label"
                            >
                                Username
                            </label>

                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter Username"
                                onChange={(e) =>
                                    setUsername(
                                        e.target.value
                                    )
                                }
                            />
                        </div>
                        <div className="mb-3">
                            <label
                                className="form-label"
                            >
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control"
                                placeholder="Enter Password"
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        <button
                            className="
                            btn
                            btn-primary
                            w-100
                            mb-3
                            "
                            onClick={login}
                        >
                            Login
                        </button>

                        <button
                            className="
                            btn
                            btn-success
                            w-100
                            mb-2
                            "
                            onClick={openPatients}
                        >
                            Open Patients
                        </button>

                        <button
                            className="
                            btn
                            btn-info
                            w-100
                            "
                            onClick={openDoctors}
                        >
                            Open Doctors
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App;