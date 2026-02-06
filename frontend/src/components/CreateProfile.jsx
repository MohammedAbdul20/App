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

  return (
    <form onSubmit={submitForm}>
      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="status" placeholder="status" onChange={handleChange} />
      <button type="submit" style={{marginLeft:'8px'}}>Create Profile</button>
    </form>
  );
}
