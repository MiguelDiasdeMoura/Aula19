import { useEffect, useState } from 'react';
import './App.css';
import { getUsers, updateUser } from './services/Api';

function App() {
  const [users,setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)
  useEffect(()=>{
    loadUsers()
  },[])
  const loadUsers = async ()=>{
    const data = await getUsers()
    setUsers(data)
  }
  const handleSave = async (user)=>{
    if(user.id){
      const update = await updateUser(user.id,user)
      setUsers(users.map(u=> u.id === user.id ? update : u))
      
    }else{
      const newUser = await createUser(user)
      setUsers([...users,newUser])
    }
    setEditingUser(null)
  }
  return (
    <div className="App">
      <header className="App-header">
        
      </header>
    </div>
  );
}

export default App;
