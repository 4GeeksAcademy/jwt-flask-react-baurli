import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Private = () => {
    const [message, setMessage] = useState("");
    const [userId, setUserId] = useState("");
    const navigate = useNavigate();

    const getPrivateData = async () => {
        const token = sessionStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {
            const resp = await fetch(import.meta.env.VITE_BACKEND_URL + "/api/private", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": "Bearer " + token
                }
            });

            const data = await resp.json();

            if (!resp.ok) {
                sessionStorage.removeItem("token");
                navigate("/login");
                return;
            }

            setMessage(data.msg);
            setUserId(data.user_id);
        } catch (error) {
            console.error(error);
            sessionStorage.removeItem("token");
            navigate("/login");
        }
    };

    const handleLogout = () => {
        sessionStorage.removeItem("token");
        navigate("/login");
    };

    useEffect(() => {
        getPrivateData();
    }, []);

    return (
        <div className="container mt-5 text-center">
            <h1>Private Page</h1>
            <p className="mt-3">{message}</p>
            <p>User ID: {userId}</p>

            <button className="btn btn-danger mt-3" onClick={handleLogout}>
                Logout
            </button>
        </div>
    );
};