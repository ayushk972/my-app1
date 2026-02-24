import React from "react";
// import "./assets/styles.css";

export default function Dashboard({username}) {
    return (
        <div className="dashboard-container">
            <h1>Hello {username} </h1>
            <h2>Welcome to Kodnest Dashboard!</h2>
        </div>
    );
}