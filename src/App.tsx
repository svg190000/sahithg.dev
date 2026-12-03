import { HashRouter, Route, Routes } from 'react-router-dom';
import { Cursor } from './components/Cursor';
import { Nav } from './components/Nav';
import { ScrollManager } from './components/ScrollManager';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';

export default function App() {
  return (
    <HashRouter>
      <ScrollManager />
      <Cursor />
      <Nav />
      <Routes>
        <Route path="/work/:slug" element={<ProjectPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  );
}
