import { useState } from "react";
import axios from "axios";

export default function CreateProfile() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    status: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitForm = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:8000/applicants", form);
      alert("Profile created successfully!");
    } catch (error) {
      alert("Error creating profile");
    }
  };

  const btnPrimary = {
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "4px",
  cursor: "pointer",
};

  return (
    // <form onSubmit={submitForm}>
    //   <input name="name" placeholder="Name" onChange={handleChange} style={{marginRight:'2px'}} />
    //   <input name="email" placeholder="Email" onChange={handleChange} style={{marginRight:'2px'}} />
    //   <input name="phone" placeholder="Phone" onChange={handleChange} style={{marginRight:'2px'}} />
    //   <input name="status" placeholder="status" onChange={handleChange} />
    //   <button type="submit" style={{marginLeft:'8px', backgroundColor:'#68c3df', color:'white'}}>Create Profile</button>
    // </form>
    <form onSubmit={submitForm} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" placeholder="Email" onChange={handleChange} required />
        <input name="phone" placeholder="Phone" onChange={handleChange} />
        <input name="status" placeholder="Status" onChange={handleChange} />

        <button type="submit" style={btnPrimary}>
          Create Profile
        </button>
    </form>

  );
}
