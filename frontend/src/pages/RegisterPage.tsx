import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";

import { registerUser } from "../services/authService";
import type { RegisterRequest } from "../types/auth";

export default function RegisterPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
  } = useForm<RegisterRequest>();

  const onSubmit = async (data: RegisterRequest) => {
    try {
      await registerUser(data);

      alert("Registration Successful");

      reset();

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
      }}
    >
      <h1>Register</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          placeholder="Name"
          {...register("name")}
        />

        <br />
        <br />

        <input
          placeholder="Email"
          {...register("email")}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          {...register("password")}
        />

        <br />
        <br />

        <select {...register("role")}>
          <option value="USER">USER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <br />
        <br />

        <button type="submit">
          Register
        </button>
      </form>

      <br />

      <Link to="/">
        Already have an account? Login
      </Link>
    </div>
  );
}