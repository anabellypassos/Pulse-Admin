import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from 'sonner'; 
import { lazy, Suspense, useEffect, useState } from 'react';
import { supabase } from './lib/supabase';

import { DashboardShell } from "./components/dashboard/DashboardShell";
import { LoginPage } from "./pages/LoginPage"; 
import { RegisterPage } from "./pages/RegisterPage"; 

const DashboardPage = lazy(() => import('./pages/Dashboard').then(module => ({ default: module.DashboardPage})));
const ProductsPage = lazy(() => import('./pages/Products'));
const OrdersPage = lazy(() => import('./pages/OrdersPage').then(m => ({ default: m.OrdersPage })));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage').then(m => ({ default: m.AnalyticsPage })));
const FinancePage = lazy(() => import('./pages/FinancePage').then(m => ({ default: m.FinancePage })));
const ReportsPage = lazy(() => import('./pages/ReportsPage').then(m => ({ default: m.ReportsPage })));
const UsersPage = lazy(() => import('./pages/UsersPage').then(m => ({ default: m.UsersPage })));
const SettingsPage = lazy(() => import('./pages/SettingsPage').then(m => ({ default: m.SettingsPage })));

const PageLoader = () => (
  <div className="h-screen w-full flex flex-col items-center justify-center bg-background">
    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    <p className="mt-4 text-text-secondary animate-pulse">Sincronizando Pulse Admin...</p>
  </div>
);

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });
    return () => subscription.unsubscribe();
  }, []);

  if (loading) return <PageLoader />;

  return (
    <BrowserRouter>
      <Toaster theme="dark" position="top-right" richColors /> 
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {!session ? (
            <>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/cadastro" element={<RegisterPage />} /> 
              <Route path="*" element={<Navigate to="/login" replace />} />
            </>
          ) : (
            <Route element={<DashboardShell />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/produtos" element={<ProductsPage />} />
              <Route path="/pedidos" element={<OrdersPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/financeiro" element={<FinancePage />} />
              <Route path="/relatorios" element={<ReportsPage />} />
              <Route path="/usuarios" element={<UsersPage />} />
              <Route path="/configuracoes" element={<SettingsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          )}
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}