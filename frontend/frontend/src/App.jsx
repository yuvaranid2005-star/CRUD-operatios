import { useState } from "react"
import Viewuser from "./Viewuser"
import Adduser from "./Adduser"

function App() {
  const [users, setUsers] = useState([
    { id: 1, name: "vino", email: "a@gmail.com" },
  ])
  const [editUser, setEditUser] = useState(null)

  const addUser = (user) => {
    setUsers([...users, { ...user, id: Date.now() }])
  }

  const updateUser = (updated) => {
    setUsers(users.map((u) => (u.id === updated.id ? updated : u)))
    setEditUser(null)
  }

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <div>
      <h1>CRUD operation</h1>

      <h3>{editUser ? "Edit user" : "Add user"}</h3>
      <Adduser
        onAdd={addUser}
        onUpdate={updateUser}
        editUser={editUser}
        onCancel={() => setEditUser(null)}
      />

      <h3>View user</h3>
      <Viewuser users={users} onEdit={setEditUser} onDelete={deleteUser} />
    </div>
  )
}

export default App
