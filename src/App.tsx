import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Inicio from '@/pages/Inicio';
import Estrategia from '@/pages/Estrategia';
import Negocio from '@/pages/Negocio';
import Informacion from '@/pages/Informacion';
import Aplicaciones from '@/pages/Aplicaciones';
import Tecnologia from '@/pages/Tecnologia';
import Transformacion from '@/pages/Transformacion';
import Roadmap from '@/pages/Roadmap';
import Trazabilidad from '@/pages/Trazabilidad';
import Metodo from '@/pages/Metodo';
import DeclaracionIA from '@/pages/DeclaracionIA';
import Documento from '@/pages/Documento';
import Prototipo from '@/pages/Prototipo';

export default function App() {
  return (
    <Routes>
      <Route path="/documento" element={<Documento />} />
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/estrategia" element={<Estrategia />} />
        <Route path="/negocio" element={<Negocio />} />
        <Route path="/informacion" element={<Informacion />} />
        <Route path="/aplicaciones" element={<Aplicaciones />} />
        <Route path="/tecnologia" element={<Tecnologia />} />
        <Route path="/transformacion" element={<Transformacion />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/trazabilidad" element={<Trazabilidad />} />
        <Route path="/prototipo" element={<Prototipo />} />
        <Route path="/metodo" element={<Metodo />} />
        <Route path="/declaracion-ia" element={<DeclaracionIA />} />
        <Route path="*" element={<Inicio />} />
      </Route>
    </Routes>
  );
}
