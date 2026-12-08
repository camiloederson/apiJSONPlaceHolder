import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Users from './pages/Users';
import Posts from './pages/Posts';
import UserPosts from './pages/UserPosts';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usuarios" element={<Users />} />
          <Route path="/publicaciones" element={<Posts />} />
          <Route path="/usuarios/:id" element={<UserPosts />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}