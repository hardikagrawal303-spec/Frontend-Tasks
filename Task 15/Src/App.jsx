import { Link, Routes, Route } from 'react-router';
import Home from './Home';
import About from './About';
import Blog from './Blog';
import './App.css';

function App() {
    return (
        <div>
            <nav>
                <h2>My Website</h2>

                <div>
                    <Link to="/">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/blog">Blog</Link>
                </div>
            </nav>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/blog" element={<Blog />} />
            </Routes>
        </div>
    );
}

export default App;