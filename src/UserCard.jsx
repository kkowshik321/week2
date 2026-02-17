import React from "react";

const UserCard = ({ name, email, role }) => {

    const cardStyle = {
        backgroundColor: "white",
        padding: "20px",
        margin: "15px",
        borderRadius: "10px",
        width: "260px",
        boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
        textAlign: "center",
        transition: "0.3s"
    };

    const nameStyle = {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#2c3e50",
        marginBottom: "10px"
    };

    const textStyle = {
        fontSize: "15px",
        color: "#555",
        marginBottom: "5px"
    };

    return (
        <div style={cardStyle}>
            <div style={nameStyle}>{name}</div>
            <div style={textStyle}>Email: {email}</div>
            <div style={textStyle}>Role: {role}</div>
        </div>
    );
};

export default UserCard;
