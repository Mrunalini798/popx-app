import { useState, useEffect } from "react";

function AccountSettings() {
  const [user, setUser] = useState({
    name: "Mary Doe",
    email: "mary.doe@example.com"
  });

  // Get user from localStorage
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser({ name: storedUser.name, email: storedUser.email });
    }
  }, []);

  return (
    <div style={styles.page}>
      {/* Page heading outside card */}
      <h2 style={styles.pageHeading}>Account Settings</h2>

      <div style={styles.card}>
        {/* Profile Section */}
        <div style={styles.profile}>
          <img
            src="https://i.pravatar.cc/150?img=5"
            alt="profile"
            style={styles.avatar}
          />
          <div style={styles.info}>
            <h3 style={styles.name}>{user.name}</h3>
            <p style={styles.email}>{user.email}</p>
          </div>
        </div>

        {/* Description */}
        <p style={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "#f5f5f5",
    fontFamily: "Arial, sans-serif",
    paddingTop: "50px"
  },
  pageHeading: {
    fontSize: "24px",
    fontWeight: "bold",
    marginBottom: "20px"
  },
  card: {
    width: "350px",
    padding: "30px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 0 15px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    gap: "15px"
  },
  profile: {
    display: "flex",
    alignItems: "center",
    gap: "15px"
  },
  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%"
  },
  info: {
    display: "flex",
    flexDirection: "column"
  },
  name: {
    margin: 0,
    fontSize: "20px"
  },
  email: {
    margin: 0,
    fontSize: "14px",
    color: "gray"
  },
  description: {
    marginTop: "15px",
    fontSize: "13px",
    color: "gray",
    lineHeight: "1.4"
  }
};

export default AccountSettings;