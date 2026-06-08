import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { AuthContext } from "../context/AuthContext";

const Register = () => {
  const { register } = useContext(AuthContext);

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    register(name, email, password);

    alert("Account created successfully!");

    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen flex items-center justify-center bg-[#F8F5F0]">
        <div className="bg-white p-8 rounded-2xl shadow w-full max-w-md">

          <h1 className="text-3xl font-bold mb-6 text-center">
            Create Account
          </h1>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border p-3 rounded-xl"
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border p-3 rounded-xl"
              required
            />

            <button
              className="w-full bg-black text-white p-3 rounded-xl"
            >
              Register
            </button>

          </form>

        </div>
      </section>
    </>
  );
};

export default Register;