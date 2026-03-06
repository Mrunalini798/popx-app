import { useNavigate } from "react-router-dom";
import { useState } from "react";

function CreateAccount() {

  const navigate = useNavigate();

  // States for inputs
  const [name,setName] = useState("")
  const [phone,setPhone] = useState("")
  const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
  const [company,setCompany] = useState("")
  const [agency,setAgency] = useState("")

  const handleCreateAccount = () => {
    // Validate required fields
    if(!name || !phone || !email || !password || !agency){
      alert("Please fill all required fields");
      return;
    }

    // Save user to localStorage
    const userData = { name, phone, email, password, company, agency }
    localStorage.setItem("user", JSON.stringify(userData))

    // Navigate to AccountSettings
    navigate("/account-settings")
  }

  return (
    <div style={styles.page}>
      <div style={styles.card}>

        <h2 style={styles.heading}>Create your PopX account</h2>

        <label style={styles.label}>Full Name*</label>
        <input type="text" placeholder="Enter full name" style={styles.input} value={name} onChange={(e)=>setName(e.target.value)} />

        <label style={styles.label}>Phone number*</label>
        <input type="tel" placeholder="Enter phone number" style={styles.input} value={phone} onChange={(e)=>setPhone(e.target.value)} />

        <label style={styles.label}>Email address*</label>
        <input type="email" placeholder="Enter email address" style={styles.input} value={email} onChange={(e)=>setEmail(e.target.value)} />

        <label style={styles.label}>Password*</label>
        <input type="password" placeholder="Enter password" style={styles.input} value={password} onChange={(e)=>setPassword(e.target.value)} />

        <label style={styles.label}>Company name</label>
        <input type="text" placeholder="Enter company name" style={styles.input} value={company} onChange={(e)=>setCompany(e.target.value)} />

        <label style={styles.label}>Are you an Agency?*</label>
        <div style={styles.radioContainer}>
          <label>
            <input type="radio" name="agency" value="Yes" checked={agency==="Yes"} onChange={(e)=>setAgency(e.target.value)} /> Yes
          </label>
          <label>
            <input type="radio" name="agency" value="No" checked={agency==="No"} onChange={(e)=>setAgency(e.target.value)} /> No
          </label>
        </div>

        <button style={styles.button} onClick={handleCreateAccount}>Create Account</button>

      </div>
    </div>
  )
}

const styles = {

  page:{
    height:"100vh",
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    background:"#f5f5f5"
  },

  card:{
    width:"350px",
    padding:"30px",
    background:"white",
    borderRadius:"10px",
    boxShadow:"0 0 10px rgba(0,0,0,0.1)",
    display:"flex",
    flexDirection:"column",
    gap:"10px"
  },

  heading:{
    marginBottom:"10px"
  },

  label:{
    fontSize:"14px",
    fontWeight:"500"
  },

  input:{
    padding:"10px",
    border:"1px solid #ccc",
    borderRadius:"5px"
  },

  radioContainer:{
    display:"flex",
    gap:"20px",
    marginTop:"5px"
  },

  button:{
    marginTop:"20px",
    padding:"12px",
    background:"#6C25FF",
    color:"white",
    border:"none",
    borderRadius:"6px",
    fontWeight:"bold",
    cursor:"pointer"
  }

};

export default CreateAccount;