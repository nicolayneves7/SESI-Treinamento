import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home/Home";
import DetalhesCurso from "./pages/DetalhesCursos/DetalhesCurso";
import AVA from "./pages/AVA/AVA";

function PublicLayout({ children }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          }
        />

        <Route
          path="/cursos/:id"
          element={
            <PublicLayout>
              <DetalhesCurso />
            </PublicLayout>
          }
        />

        <Route path="/area-do-aluno" element={<AVA />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;