import NavBar from './components/NavBar'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './pages/Home'
import BookDetails from "./pages/BookDetails";
import StudentProfile from "./pages/StudentProfile";

function App() {
  return (
  <BrowserRouter>
    <NavBar />
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/books/:id" element={<BookDetails />} />
    <Route path="/students/:id" element={<StudentProfile />} />

    </Routes>
  </BrowserRouter>
  )
}

export default App
