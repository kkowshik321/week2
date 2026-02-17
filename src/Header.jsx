import React from "react";

const Header = () => {

    const headerStyle = {
        backgroundColor: "#2c3e50",
        color: "white",
        padding: "20px",
        textAlign: "center",
        borderRadius: "8px",
        fontSize: "26px",
        fontWeight: "bold",
        letterSpacing: "1px"
    };

    return (
        <div style={headerStyle}>
            User Information Dashboard
        </div>
    );
};

export default Header;
