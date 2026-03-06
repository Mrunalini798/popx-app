import { useNavigate } from "react-router-dom";

function Welcome() {

  const navigate = useNavigate()

  return (

    <div style={{
      height:"100vh",
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      background:"#f5f5f5"
    }}>

      <div style={{
        width:"350px",
        padding:"30px",
        background:"white",
        borderRadius:"10px",
        boxShadow:"0 0 10px rgba(0,0,0,0.1)",
        fontFamily:"Arial"
      }}>

        <h1>Welcome to PopX</h1>

        <p style={{color:"gray"}}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>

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
          onClick={()=>navigate("/create-account")}
        >
          Create Account
        </button>

        <button
          style={{
            width:"100%",
            padding:"12px",
            background:"#E5D9FF",
            border:"none",
            borderRadius:"6px",
            marginTop:"10px"
          }}
          onClick={()=>navigate("/login")}
        >
          Already Registered? Login
        </button>

      </div>

    </div>
  )
}

export default Welcome