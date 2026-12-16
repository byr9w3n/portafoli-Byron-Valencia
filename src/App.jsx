import { BrowserRouter, Route, Routes } from "react-router"
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Register from "./pages/Register"
import NotFoun from "./pages/NotFoun"


const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Landing/>} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="dashboard" element={<NotFoun />} />
    </Routes>
    </BrowserRouter>
  )
}


export default App
