import { useQuery } from "@tanstack/react-query";

import {
  getUserContent,
  getAdminContent,
} from "../services/authService";

export default function DashboardPage() {
  const name = localStorage.getItem("name");
  const role = localStorage.getItem("role");

  const {
    data: userContent,
    isLoading: userLoading,
  } = useQuery({
    queryKey: ["userContent"],
    queryFn: getUserContent,
  });

  const {
    data: adminContent,
    isLoading: adminLoading,
  } = useQuery({
    queryKey: ["adminContent"],
    queryFn: getAdminContent,
    enabled: role === "ADMIN",
  });

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div
      style={{
        padding: "30px",
      }}
    >
      <h1>Dashboard</h1>

      <h2>Welcome {name}</h2>

      <p>Role : {role}</p>

      <hr />

      <h3>User Content</h3>

      <p>
        {userLoading
          ? "Loading..."
          : userContent}
      </p>

      {role === "ADMIN" && (
        <>
          <h3>Admin Content</h3>

          <p>
            {adminLoading
              ? "Loading..."
              : adminContent}
          </p>
        </>
      )}

      <br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}