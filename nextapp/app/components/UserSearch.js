"use client";
import { useState, useEffect } from "react";

function UserSearch() {

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("https://dummyjson.com/users")
        // fetch start a request and immediately returns a promise

        .then(response => response.json())
        // then is used with promise in JS
        // when the async task finishes, run this code and fetch the data


        .then(data=>setUsers(data.users));
    },[]);

    const filterFirstName = users.filter(user =>
        user.firstName.includes(search)
    )

    

    return (
        <div>
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}></input>

            {filterFirstName.map(user =>(
                <span key={user.id}>
                    <br></br>
                    {user.firstName} {"      "} 
                    {user.lastName} {"   |   Company: "} 
                    {user.company.name} {"   |    Email: "}
                    {user.email} {"   |   "} 
                    <br></br>
                </span>
            ))}
        </div>
    )
}

export default UserSearch;