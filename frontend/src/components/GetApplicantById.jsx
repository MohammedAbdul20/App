import { useState } from "react";
import axios from "axios";

export default function GetApplicantById() {
  const [id, setId] = useState("");
  const [applicant, setApplicant] = useState(null);
  const [error, setError] = useState("");

  const fetchApplicant = async () => {
    try {
      setError("");
      const res = await axios.get(
        `http://127.0.0.1:8000/applicants/${id}`
      );
      setApplicant(res.data);
    } catch (err) {
      setApplicant(null);
      setError("Applicant not found");
    }
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Find Applicant by ID</h2>

      <input
        type="number"
        placeholder="Enter Applicant ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />

      <button onClick={fetchApplicant} style={{marginLeft:'8px'}}>Search</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {applicant && (
        <div style={{ marginTop: "15px" }}>
          <p><b>ID:</b> {applicant.id}</p>
          <p><b>Name:</b> {applicant.name}</p>
          <p><b>Email:</b> {applicant.email}</p>
          <p><b>Phone:</b> {applicant.phone}</p>
          <p><b>Status:</b> {applicant.status}</p>
        </div>
      )}
    </div>
  );
}
