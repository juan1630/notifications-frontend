import type React from "react";
import { useNavigate } from "react-router";
import { LoginClient } from "./clients/login.client";
import { setLocalStorageAdapter } from "./localStorage.adapter";

export const LoginPage = () => {
  const navigate = useNavigate();
  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const formValue = {
      email: formData.get("email") as string,
      password: formData.get("password") as string,
    };

    const response = await LoginClient(formValue);
    if (response.statusCode === 500) {
      alert(response.message);
    }
    if (response.statusCode === 400) {
      alert(response.message);
    }

    if (response.token) {
      setLocalStorageAdapter(response.token);
      navigate("/notifications");
    }
  };

  return (
    <>
      <div className="container">
        <div className="row">
          <h2 className="mt-4">Login page</h2>
          <div className="col-6 offset-3">
            <form onSubmit={handleSubmit}>
              <input
                className="form-control mb-5"
                type="email"
                name="email"
                placeholder="example@example.com"
              />
              <input
                className="form-control mb-5"
                type="password"
                name="password"
                placeholder="Password"
              />
              <button className="btn w-100 mb-2">Login</button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};
