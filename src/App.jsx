import NavBar from './components/NavBar'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import BookDetails from "./pages/BookDetails";
import StudentProfile from "./pages/StudentProfile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyBooks from "./pages/MyBooks";
import BookForm from "./pages/BookForm";
import Profile from "./pages/Profile";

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
    <Route path="/my-books" element={<MyBooks />} />
    <Route path="/books/add" element={<BookForm />} />
    <Route path="/books/edit/:id" element={<BookForm />} />
    <Route path="/profile" element={<Profile />} />
    

    </Routes>
  </BrowserRouter>
  )
}

export default App
