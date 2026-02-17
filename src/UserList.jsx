import React from "react";
import UserCard from "./UserCard";
import { users } from "./users1";

const UserList = () => {

    const listStyle = {
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        marginTop: "30px"
    };

    return (
        <div style={listStyle}>
            {users.map((user) => (
                <UserCard
                    key={user.id}
                    name={user.name}
                    email={user.email}
                    role={user.role}
                />
            ))}
        </div>
    );
};

export default UserList;
