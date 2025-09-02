import { useState, useEffect } from "react";

export default function SearchUserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  // Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
        setLoading(false);
      });
  }, []);

  // Filter users by search query
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(query.toLowerCase()) ||
    user.email.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-4">Search User List</h1>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-6 p-2 border rounded-xl w-full max-w-lg shadow-sm"
      />

      {loading ? (
        <p className="text-lg">Loading users...</p>
      ) : filteredUsers.length > 0 ? (
        <ul className="bg-white shadow-md rounded-2xl p-6 w-full max-w-lg">
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              className="p-3 border-b last:border-none hover:bg-gray-50 transition"
            >
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
              <p className="text-sm text-gray-500">{user.company.name}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-600">No users found.</p>
      )}
    </div>
  );
}
