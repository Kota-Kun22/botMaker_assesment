import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";
import type { LoginRequest } from "../types/auth";

export default function LoginPage() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
    } = useForm<LoginRequest>();

    const onSubmit = async (data: LoginRequest) => {

        try {

            const response = await loginUser(data);

            localStorage.setItem(
                "token",
                response.token
            );

            localStorage.setItem(
                "name",
                response.name
            );

            localStorage.setItem(
                "email",
                response.email
            );

            localStorage.setItem(
                "role",
                response.role
            );

            alert("Login Successful");

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            alert("Invalid Credentials");
        }
    };

    return (
        <div
            style={{
                maxWidth: "400px",
                margin: "50px auto"
            }}
        >
            <h1>Login</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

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

                <button type="submit">
                    Login
                </button>

            </form>

            <br />

            <Link to="/register">
                New User? Register
            </Link>

        </div>
    );
}