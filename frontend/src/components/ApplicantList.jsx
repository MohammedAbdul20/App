// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function ApplicantList() {
//   const [applicants, setApplicants] = useState([]);

// //   useEffect(() => {
// //     axios
// //       .get("http://127.0.0.1:8000/applicants")
// //       .then((res) => setApplicants(res.data))
// //       .catch(() => alert("Error fetching applicants"));
// //   }, []);
//     useEffect(() => {
//   axios
//     .get("http://127.0.0.1:8000/applicants")
//     .then((res) => {
//       console.log("API DATA:", res.data);
//       alert(JSON.stringify(res.data));
//       setApplicants(res.data);
//     })
//     .catch((err) => {
//       console.error("API ERROR:", err);
//       alert("API call failed");
//     });
// }, []);


//   return (
//     <>
//     <h2>All Applicants</h2>
//         <ul>
//             {applicants.map((a, index) => (
//             <li key={index}>
//             {a[1]} ({a[2]})
//             {a[3]} {a[4]} {a[5]}
//             </li>
//                 ))}
//        </ul>
//     </>
//   );
// }
import { useEffect, useState } from "react";
import axios from "axios";

export default function AllApplicants() {
  const [applicants, setApplicants] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:8000/applicants")
      .then((res) => {
        console.log("Applicants:", res.data); // DEBUG
        setApplicants(res.data);
      })
      .catch((err) => {
        console.error("Error fetching applicants:", err);
      });
  }, []);

  const deleteApplicant = async (id) => {
  if (!window.confirm("Are you sure?")) return;

  await axios.delete(`http://127.0.0.1:8000/applicants/${id}`);

  setApplicants(applicants.filter((a) => a.id !== id));
  };


  return (
    <div style={{ padding: "20px" }}>
      <h2>All Applicants</h2>

      {applicants.length === 0 ? (
        <p>No applicants found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {applicants.map((a) => (
              <tr key={a.id}>
                <td>{a.id}</td>
                <td>{a.name}</td>
                <td>{a.email}</td>
                <td>{a.phone}</td>
                <td>{a.status}</td>
                <td>{new Date(a.created_at).toLocaleString()}</td>
                <td><button onClick={() => deleteApplicant(a.id)}>
                  Delete
                </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
