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

// useEffect(() => {
  //   axios
  //     .get("http://127.0.0.1:8000/applicants")
  //     .then((res) => {
  //       console.log("Applicants:", res.data); // DEBUG
  //       setApplicants(res.data);
  //     })
  //     .catch((err) => {
  //       console.error("Error fetching applicants:", err);
  //     });
  // }, []);

import { useEffect, useState } from "react";
import axios from "axios";


export default function AllApplicants() {
  const [applicants, setApplicants] = useState([]);
  const [loaded, setLoaded] = useState(false);

  
  const fetchApplicants = async () => {
    const res = await axios.get(
      "http://127.0.0.1:8000/applicants"
    );
    setApplicants(res.data);
    setLoaded(true);
  };

  const deleteApplicant = async (id) => {
  if (!window.confirm("Are you sure?")) return;

  await axios.delete(`http://127.0.0.1:8000/applicants/${id}`);

  setApplicants(applicants.filter((a) => a.id !== id));
  };


  return (
    <div style={{ padding: "30px" }}>
      <h2>All Applicants</h2>
      
      {/* <button onClick={fetchApplicants}>
        Get Applicants
      </button> */}

      {!loaded && <p>Click the button to load applicants</p>}

      {/* {loaded && applicants.length === 0 && (
        <p>No applicants found</p>
      )} */}

      {applicants.length === 0 ? (
        <p> - </p>
      ) : (
        <table  cellPadding="10">
          <thead style={{backgroundColor: "blue", border : "1px solid #ddd"} }>
            <tr >
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Created At</th>
              <th style={{backgroundColor:"green"}}>Actions</th>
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
      
      <br />

      <button onClick={fetchApplicants} >
        Get Applicants
      </button>
      
    </div>
  );
}
