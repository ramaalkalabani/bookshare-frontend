import NavBar from './components/NavBar'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import BookDetails from "./pages/BookDetails";
import StudentProfile from "./pages/StudentProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
  <BrowserRouter>
    <NavBar />
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/books/:id" element={<BookDetails />} />
    <Route path="/students/:id" element={<StudentProfile />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    </Routes>
  </BrowserRouter>
  )
}

export default App
