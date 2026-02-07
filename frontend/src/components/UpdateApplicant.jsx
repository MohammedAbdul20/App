const btnPrimary = {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "4px",
    marginLeft:'8px'
  };

import { useState } from "react";
import axios from "axios";

export default function UpdateApplicant() {
  const [id, setId] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    status: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const updateApplicant = async () => {
    await axios.put(
      `http://127.0.0.1:8000/applicants/${id}`,
      form
    );
    alert("Applicant updated");
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Update Applicant</h2>

      <input placeholder="ID" onChange={(e) => setId(e.target.value)} style={{marginRight:'6px'}} />

      <input name="name" placeholder="Name" onChange={handleChange} style={{marginRight:'6px'}} />
      <input name="email" placeholder="Email" onChange={handleChange} style={{marginRight:'6px'}} />
      <input name="phone" placeholder="Phone" onChange={handleChange} style={{marginRight:'6px'}}/>
      <input name="status" placeholder="Status" onChange={handleChange} />

      <button onClick={updateApplicant} style={{marginLeft:'8px'}}>Update</button>
    </div>
  );
}
