// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import CanvasPage from './pages/CanvasPage';
// import ErrorBoundary from './components/ErrorBoundary';
// import './App.css';

// function App() {
//   return (
//     <ErrorBoundary>
//       <Router>
//         <div className="min-h-screen bg-gray-50">
//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/canvas/:sceneId" element={<CanvasPage />} />
//             <Route path="*" element={<NotFound />} />
//           </Routes>
//         </div>
//       </Router>
//     </ErrorBoundary>
//   );
// }

// function NotFound() {
//   return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="text-center">
//         <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
//         <p className="text-xl text-gray-600">Page not found</p>
//       </div>
//     </div>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CanvasPage from './pages/CanvasPage';
import ErrorBoundary from './components/ErrorBoundary';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/canvas/:sceneId" element={<CanvasPage />} />
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
