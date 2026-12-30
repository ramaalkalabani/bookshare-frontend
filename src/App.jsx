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
import Requests from "./pages/Requests";
import ManageUsers from './pages/admin/ManageUsers';
import ManageBooks from "./pages/admin/ManageBooks";

function App() {
  return (
  <BrowserRouter>
    <NavBar role="admin" />  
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
    <Route path="/requests" element={<Requests />} />
    <Route path="/admin/users" element={<ManageUsers />} />
    <Route path="/admin/books" element={<ManageBooks />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App
