import { BrowserRouter, Routes, Route } from 'react-router';
import Home from '../pages/home';
import Login from '../pages/login';
import { AuthProvider } from '../context/authContext';
import Dashboard from '../pages/dashboard';
import AppLayout from '../layout/appLayout';
import PrivateRoutes from './privateRoutes';
import Transactions from '../pages/transactions';
import TransactionsForm from '../pages/transactionsForm';
import { ToastContainer } from 'react-toastify';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route
            path="*"
            element={
              <div className="h-screen flex flex-col items-center justify-center">
                <p className="text-9xl font-black">404</p>
                <h2 className="text-red-500 text-3xl">Página não encontrada!</h2>
              </div>
            }
          />
          {/* Rotas públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          {/* Rotas privadas */}
          <Route element={<PrivateRoutes />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/transactions/new" element={<TransactionsForm />} />
            </Route>
          </Route>
        </Routes>
        <ToastContainer theme='colored'/>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default AppRoutes;
