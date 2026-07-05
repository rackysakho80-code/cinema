import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages publiques
import LandingPage from "../Pages/landing/LandingPage";
import Login from "../Pages/auth/Login";
import Register from "../Pages/auth/Register";
import ResetPassword from "../Pages/auth/Resetpassword";
import FilmsPage from "../Pages/films/FilmsPage";

// Pages protégées (nécessitent une connexion)
import SeancesPage from "../Pages/seances/SeancesPage";
import ReservationPage from "../Pages/reservation/ReservationPage";
import PaiementPage from "../Pages/paiement/PaiementPage";
import TicketPage from "../Pages/ticket/TicketPage";
import DashboardHome from "../Pages/dashboard/DashboardHome";
import Reservations from "../Pages/dashboard/Reservations";
import Tickets from "../Pages/dashboard/Tickets";

import ProtectedRoute from "./ProtectedRoute";

export default function AppRouter() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        <Route path="/auth/reset" element={<ResetPassword />} />
        <Route path="/films" element={<FilmsPage />} />

        {/* Routes protégées : le backend exige un JWT pour ces endpoints */}
        <Route
          path="/films/:id"
          element={
            <ProtectedRoute>
              <SeancesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/reservation/:id"
          element={
            <ProtectedRoute>
              <ReservationPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/paiement"
          element={
            <ProtectedRoute>
              <PaiementPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ticket/:id"
          element={
            <ProtectedRoute>
              <TicketPage />
            </ProtectedRoute>
          }
        />

        {/* Routes Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardHome />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/reservations"
          element={
            <ProtectedRoute>
              <Reservations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard/tickets"
          element={
            <ProtectedRoute>
              <Tickets />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}
