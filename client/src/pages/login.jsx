import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"; // import the CSS file

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);

      if (res.data.success) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("userId", res.data.user._id);
        alert("Login Successful ✅");
        navigate("/");
        window.location.reload();
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-heading">Login</h2>

      <form onSubmit={submitHandler} className="login-card">
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          className="login-input"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
          className="login-input"
        />

        <button type="submit" className="login-button">
          Login
        </button>
      </form>

      <p>
        New User? <Link to="/signup" className="login-link">Signup</Link>
      </p>
    </div>
  );
};

export default Login;