import { useNavigate } from "react-router-dom";

function Login(){

  const navigate = useNavigate();

  return(

    <div style={{padding:"30px"}}>

      <h2>Signin to your PopX account</h2>

      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <input
        type="email"
        placeholder="Email Address"
        style={{display:"block", marginTop:"20px", padding:"10px", width:"250px"}}
      />

      <input
        type="password"
        placeholder="Password"
        style={{display:"block", marginTop:"15px", padding:"10px", width:"250px"}}
      />

      <button
        style={{
          marginTop:"20px",
          padding:"10px",
          width:"270px",
          background:"#6C25FF",
          color:"white",
          border:"none",
          borderRadius:"5px"
        }}
        onClick={()=>navigate("/account")}
      >
        Login
      </button>

    </div>

  )
}

export default Login