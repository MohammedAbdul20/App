import CreateProfile from "./CreateProfile";
import GetApplicantById from "./GetApplicantById";
import UpdateApplicant from "./UpdateApplicant";
import AllApplicants from "./ApplicantList";

export default function Dashboard() {
  return (
    

    <div style={styles.page}>
      
      <h1 style={styles.title}>Applicant Management Dashboard</h1>

      <div style={styles.row}>
        <div style={styles.card}>
          <CreateProfile />
        </div>

        <div style={styles.card}>
          <GetApplicantById />
        </div>
      </div>

      <div style={styles.card}>
        <UpdateApplicant />
      </div>
      
      <br />

      <div style={styles.card}>
        <AllApplicants />
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f8",
  },
  title: {
    textAlign: "center",
    marginBottom: "30px",
  },
  row: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },
  card: {
    background: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    flex: 1,
  },
};
