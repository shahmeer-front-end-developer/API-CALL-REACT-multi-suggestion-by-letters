import React, { useState, useEffect } from "react";

function App() {
  const [text, setText] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (text === "") {
      setUsers([]);
      return;
    }

    fetch(`https://api.github.com/search/users?q=${text}`)
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.items || []);
      });
  }, [text]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>GitHub User Search</h2>

      <input
        type="text"
        placeholder="Type username..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.login}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
