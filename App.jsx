import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomePage from './pages/HomePage';
import HowItWorksPage from './pages/HowItWorksPage';
import AboutPage from './pages/AboutPage';
import ContactSupportPage from './pages/ContactSupportPage';
import FindTrucksPage from './pages/FindTrucksPage';
import TruckDetailsPage from './pages/TruckDetailsPage';
import LoginPage from './pages/LoginPage';
import TruckOwnerRegisterPage from './pages/TruckOwnerRegisterPage';
import ShopkeeperRegisterPage from './pages/ShopkeeperRegisterPage';
import TruckOwnerDashboard from './pages/TruckOwnerDashboard';
import ShopkeeperDashboard from './pages/ShopkeeperDashboard';
import AddVehiclePage from './pages/AddVehiclePage';
import PostJourneyPage from './pages/PostJourneyPage';
import CargoBookingPage from './pages/CargoBookingPage';
import BookingsPage from './pages/BookingsPage';
import LiveTrackingPage from './pages/LiveTrackingPage';
import PaymentsPage from './pages/PaymentsPage';
import ProfilePage from './pages/ProfilePage';
import AdminDashboard from './pages/AdminDashboard';
import AdminVerificationPage from './pages/AdminVerificationPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Marketplace Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactSupportPage />} />
              <Route path="/find-trucks" element={<FindTrucksPage />} />
              <Route path="/trucks/:id" element={<TruckDetailsPage />} />

              {/* Auth & Dual-Portal Registration */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register/truck-owner" element={<TruckOwnerRegisterPage />} />
              <Route path="/register/shopkeeper" element={<ShopkeeperRegisterPage />} />

              {/* Truck Owner Portal */}
              <Route
                path="/owner/dashboard"
                element={
                  <ProtectedRoute roles={['truck_owner']}>
                    <TruckOwnerDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/add-vehicle"
                element={
                  <ProtectedRoute roles={['truck_owner']}>
                    <AddVehiclePage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/post-journey"
                element={
                  <ProtectedRoute roles={['truck_owner']}>
                    <PostJourneyPage />
                  </ProtectedRoute>
                }
              />

              {/* Shopkeeper Portal */}
              <Route
                path="/shopkeeper/dashboard"
                element={
                  <ProtectedRoute roles={['shopkeeper']}>
                    <ShopkeeperDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/book/:journeyId" element={<CargoBookingPage />} />

              {/* Shared Authenticated Workflows */}
              <Route
                path="/bookings"
                element={
                  <ProtectedRoute>
                    <BookingsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/tracking/:bookingId"
                element={
                  <ProtectedRoute>
                    <LiveTrackingPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/payments"
                element={
                  <ProtectedRoute>
                    <PaymentsPage />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                }
              />

              {/* Admin Portal */}
              <Route
                path="/admin/dashboard"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/admin/verification"
                element={
                  <ProtectedRoute roles={['admin']}>
                    <AdminVerificationPage />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
