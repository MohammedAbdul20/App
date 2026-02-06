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

      <input placeholder="ID" onChange={(e) => setId(e.target.value)} />

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="status" placeholder="Status" onChange={handleChange} />

      <button onClick={updateApplicant} style={{marginLeft:'8px'}}>Update</button>
    </div>
  );
}
