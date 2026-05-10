import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { StudentProvider } from './contexts/StudentContext';
import Navbar from './components/Navbar';
import StudentList from './pages/StudentList';
import Favorites from './pages/Favorites';

function App() {
  return (
    <StudentProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main className="container">
            <Routes>
              <Route path="/" element={<StudentList />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </main>
        </div>
      </Router>
    </StudentProvider>
  );
}

export default App;
