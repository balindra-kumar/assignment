
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

function App() {

  return (
    <div className="App">
      <div>

       <div className="py-2  bg-dark">
         <div className="container">
          <nav className='navbar navbar-expand-lg' data-bs-theme="dark">
              <a class="navbar-brand" href="#">CLO-SET CONNECT Store</a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className='navbar-nav me-auto'>
              <li className='nav-item'>
                <Link to="/" className='nav-link'>Home</Link>
              </li>
              <li> <Link to="/about"  className='nav-link'>About</Link></li>
            </ul>
            </div>
        </nav>
        </div>
       </div>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>

      </div>

    </div>
  );
}

export default App;
