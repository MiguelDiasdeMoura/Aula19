import { useEffect, useState } from "react";

function ClienteForm({onSave, editingUser}){
    const [formData, setFormData] = useState({
        name:"",
        email:""
    })
    useEffect(()=>{
        if (editingUser){
            setFormData(editingUser)
        }
    },[editingUser])

    const handleChange = (e)=>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }
    const handleSubmit = (e)=>{
        e.preventDefault()
        onSave(formData)
        setFormData({ name: "",email:""})
    }
    return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4">
      <div className="mb-3">
        <label className="form-label">Nome</label>
        <input
          type="text"
          name="name"
          className="form-control"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Email</label>
        <input
          type="email"
          name="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <button className="btn btn-primary">
        {editingUser ? "Atualizar" : "Cadastrar"}
      </button>
    </form>
  );
}
export default ClienteForm