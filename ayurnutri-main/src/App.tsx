import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { PatientsProvider } from "@/hooks/usePatients";
import { AppointmentsProvider } from "@/hooks/useAppointments"; // ADD THIS IMPORT
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Nutrition from "./pages/Nutrition";
import NotFound from "./pages/NotFound";
import PatientList from "./components/PatientList";
import AppointmentList from "./components/AppointmentList"; // ADD THIS IMPORT

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <PatientsProvider>
          <AppointmentsProvider> {/* ADD THIS PROVIDER */}
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/patients" element={<PatientList />} />
                <Route path="/appointments" element={<AppointmentList />} /> {/* ADD THIS ROUTE */}
                <Route path="/nutrition" element={<Nutrition />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </AppointmentsProvider> {/* CLOSE PROVIDER */}
        </PatientsProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;