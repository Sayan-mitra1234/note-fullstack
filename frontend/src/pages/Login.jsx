import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [data, setData] = useState({});
  const navigate = useNavigate();

 const handleLogin = async () => {
  try {
    const res = await API.post("/user/login", data);

    console.log("SUCCESS:", res.data);

    localStorage.setItem("token", res.data.accessToken);
    navigate("/dashboard");

  } catch (err) {
    console.log("FULL ERROR:", err); // 👈 full axios error
    console.log("BACKEND MESSAGE:", err.response?.data); // 👈 actual reason

    alert(err.response?.data?.message || "Login failed");
  }
};

  return (
    <div>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e => setData({...data, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setData({...data, password: e.target.value})} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}