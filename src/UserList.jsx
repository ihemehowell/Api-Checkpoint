import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [listOfUser, setListOfUser] = useState([]); // state to store users
  const [loading, setLoading] = useState(true);     // loading state

  useEffect(() => {
    // fetch data from JSONPlaceholder
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data); // save users into state
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2 className="text-center">Loading users...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>User List</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              background: "#f8f9fa",
              margin: "10px 0",
              padding: "15px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{user.name}</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Phone:</strong> {user.phone}
            </p>
            <p>
              <strong>Company:</strong> {user.company.name}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
