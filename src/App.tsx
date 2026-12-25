import { BrowserRouter, Routes, Route } from "react-router";
import { Register } from "./register/register.page";
import { LoginPage } from "./auth/login.page";
import { HomePage } from "./home/home.page";

import "./App.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/notifications" element={<HomePage />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
