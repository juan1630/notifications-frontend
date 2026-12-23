import { NavLink } from "react-router";
import { useRegister } from "./hooks/useRegister";
import { registerClinet } from "./clients/register.client";

export const Register = () => {
  const { formState, handleChangeInput } = useRegister({
    fullName: "",
    password: "",
    email: "",
    phoneNumber: "",
  });

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const response = await registerClinet(formState);
    if (response.statusCode === 500) {
      alert(response.message);
    }
    if (response.statusCode === 400) {
      alert(response.message);
    }
  };
  return (
    <>
      <div className="section">
        <h2 className="text-center mb-5"> Register page </h2>
        <div className="container mb-4">
          <div className="row">
            <div className="col-6 offset-3">
              <form onSubmit={handleSubmit}>
                <input
                  className="form-control mb-5"
                  type="text"
                  name="fullName"
                  placeholder="Full name"
                  onChange={handleChangeInput}
                />
                <input
                  className="form-control mb-5"
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleChangeInput}
                />
                <input
                  className="form-control mb-5"
                  type="email"
                  name="email"
                  placeholder="example@gmail.com"
                  onChange={handleChangeInput}
                />
                <input
                  className="form-control mb-5"
                  type="number"
                  name="phoneNumber"
                  placeholder="555 55 555"
                  onChange={handleChangeInput}
                />
                <button className="btn w-100 mb-2">Register</button>
                <p className="mt-5 text-center">
                  ¿Ya tienes una cuenta?
                  <NavLink to="/login"> Login </NavLink>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
