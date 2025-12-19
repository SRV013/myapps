import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import About from './pages/About';
import Contact from './pages/Contact';

import DashboardLayout from './pages/demos/dashboard/DashboardLayout';
import DashboardHome from './pages/demos/dashboard/DashboardHome';
import DashboardSales from './pages/demos/dashboard/DashboardSales';
import DashboardClients from './pages/demos/dashboard/DashboardClients';
import DashboardSuppliers from './pages/demos/dashboard/DashboardSuppliers';
import DashboardStats from './pages/demos/dashboard/DashboardStats';
import DashboardOrders from './pages/demos/dashboard/DashboardOrders';
import DashboardPurchases from './pages/demos/dashboard/DashboardPurchases';
import DashboardQuotes from './pages/demos/dashboard/DashboardQuotes';
import DashboardBuy from './pages/demos/dashboard/DashboardBuy';
import DashboardHistory from './pages/demos/dashboard/DashboardHistory';
import DashboardSettings from './pages/demos/dashboard/DashboardSettings';
import DashboardProfile from './pages/demos/dashboard/DashboardProfile';
import DashboardCash from './pages/demos/dashboard/DashboardCash';
import DashboardPayments from './pages/demos/dashboard/DashboardPayments';
import DashboardPaymentsSuppliers from './pages/demos/dashboard/DashboardPaymentsSuppliers';
import DashboardPaymentsClients from './pages/demos/dashboard/DashboardPaymentsClients';

function App() {
  return (
    <Routes>
      <Route path="/demos/dashboard-ecommerce" element={<DashboardLayout />}>
        <Route index element={<DashboardHome />} />
        <Route path="ventas" element={<DashboardSales />} />
        <Route path="presupuestos" element={<DashboardQuotes />} />
        <Route path="compras" element={<DashboardBuy />} />
        <Route path="historial" element={<DashboardHistory />} />
        <Route path="historial/ventas" element={<DashboardOrders />} />
        <Route path="historial/compras" element={<DashboardPurchases />} />
        <Route path="clientes" element={<DashboardClients />} />
        <Route path="proveedores" element={<DashboardSuppliers />} />
        <Route path="estadisticas" element={<DashboardStats />} />
        <Route path="pagos" element={<DashboardPayments />} />
        <Route path="pagos/proveedores" element={<DashboardPaymentsSuppliers />} />
        <Route path="pagos/clientes" element={<DashboardPaymentsClients />} />
        <Route path="caja" element={<DashboardCash />} />
        <Route path="ajustes" element={<DashboardSettings />} />
        <Route path="perfil" element={<DashboardProfile />} />
      </Route>

      <Route path="/*" element={
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Layout>
      } />
    </Routes>
  );
}

export default App;
