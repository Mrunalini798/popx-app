import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  return (
    <div style={{
      width:"350px",
      margin:"150px auto",
      fontFamily:"Arial"
    }}>

      <h2>Signin to your PopX account</h2>

      <p style={{color:"gray"}}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <input
        type="email"
        placeholder="Email Address"
        style={{
          width:"100%",
          padding:"10px",
          marginTop:"20px",
          border:"1px solid #ccc",
          borderRadius:"5px"
        }}
      />

      <input
        type="password"
        placeholder="Password"
        style={{
          width:"100%",
          padding:"10px",
          marginTop:"10px",
          border:"1px solid #ccc",
          borderRadius:"5px"
        }}
      />

      <button
        style={{
          width:"100%",
          padding:"12px",
          background:"#6C25FF",
          color:"white",
          border:"none",
          borderRadius:"6px",
          marginTop:"20px"
        }}
        onClick={()=>navigate("/account-settings")}
      >
        Login
      </button>

    </div>
  )
}

export default Login