import { useContext, useState } from "react";
import "./login.css";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading ] = useState(false);
  const { loggedInUser, setLoggedInUser } = useContext(AuthContext);

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if(username.trim() === "" || password.trim() === "") {
      setError("Please fill in all fields.");
      return;
    }
    setIsLoading(true);
    fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })
      .then(res => {
        if (!res.ok) throw new Error("Failed To Login");
        return res.json();
      })
      .then((data) => {
        const user = {
            id: data.id,
            firstName: data.firstName,
        }
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        setLoggedInUser(user);
        console.log(data);
      })
      .catch((problem) => setError(problem.message))
      .finally(() => setIsLoading(false))
    }

    function handleLogout() {
        localStorage.removeItem("loggedInUser");
        setUsername("");
        setPassword("");
        setError("");
        setLoggedInUser(null);
    }

    if (loggedInUser) {
        return (
            <div className="login-page">
                <div className="login-form" onSubmit={handleSubmit}>
                    <div className="login-heading">
                    <h1>Welcome Back {loggedInUser.firstName}</h1>
                    <p>Enter Your Details To Log In To Your Account.</p>
                    <button className="login-button" onClick={handleLogout}>
                        Logout
                    </button>
                    </div>
                </div>
            </div>
        )
    }

  return (
    <div className="login-page">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-heading">
          <h1>Welcome Back</h1>
          <p>Enter Your Details To Log In To Your Account.</p>
        </div>
        <div className="login-field">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            autoComplete="username"
            placeholder="Enter Your Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            autoComplete="current-password"
            placeholder="Enter Your Password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
        </div>
        {error && <p className="login-error">{error}</p>}
        <button className="login-button" type="submit" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default Login;
