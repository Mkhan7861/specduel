import { useState, useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { CompareProvider } from "@/context/CompareContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CompareBar } from "@/components/CompareBar";
import Home from "@/pages/Home";
import Category from "@/pages/Category";
import ProductDetail from "@/pages/ProductDetail";
import Compare from "@/pages/Compare";
import Search from "@/pages/Search";
import AdminLogin from "@/admin/AdminLogin";
import AdminLayout from "@/admin/AdminLayout";
import AdminDashboard from "@/admin/AdminDashboard";
import { getAdminSession } from "@/admin/useAdminAuth";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="text-6xl mb-4">404</div>
      <h2 className="text-2xl font-bold text-[#0F1111] mb-2">Page Not Found</h2>
      <p className="text-muted-foreground mb-6">The page you are looking for does not exist.</p>
      <a href="/" className="px-6 py-2.5 bg-[#FF9900] text-black rounded font-medium hover:bg-[#e88a00] transition-colors">
        Back to Home
      </a>
    </div>
  );
}

function MainSite() {
  return (
    <div className="min-h-screen bg-[#EAEDED] flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-[1500px] mx-auto w-full px-4 py-4 pb-24">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/category/:slug" component={Category} />
          <Route path="/product/:id" component={ProductDetail} />
          <Route path="/compare" component={Compare} />
          <Route path="/search" component={Search} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <CompareBar />
    </div>
  );
}

function AdminApp() {
  const [authed, setAuthed] = useState(() => getAdminSession());
  const [location] = useLocation();

  useEffect(() => {
    setAuthed(getAdminSession());
  }, []);

  if (!authed) {
    return <AdminLogin onLogin={() => setAuthed(true)} />;
  }

  return (
    <AdminLayout onLogout={() => setAuthed(false)} currentPath={location}>
      <AdminDashboard />
    </AdminLayout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CompareProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/admin" component={AdminApp} />
            <Route path="/admin/:rest*" component={AdminApp} />
            <Route component={MainSite} />
          </Switch>
        </WouterRouter>
        <Toaster position="bottom-right" richColors />
      </CompareProvider>
    </QueryClientProvider>
  );
}
