// src/App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Import your pages
import Home from "./pages/Home";
import DataView from "./pages/DataView";
import Products from "./pages/Products";
import Community from "./pages/Community";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import Search from "./pages/Search";
import Signup from "./pages/Signup";
import UserSignup from "./pages/UserSignup";
import UserProfile from "./pages/UserProfile";
import UserSettings from "./pages/UserSettings";
import Fun from "./pages/Fun"; // Apple Catcher game
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminHome from "./pages/AdminHome";
import AdminProducts from "./pages/AdminProducts";
import AppleDetails from "./pages/AppleDetails";
import AdminAppleDetails from "./pages/AdminAppleDetails";
import AdminProductDetails from "./pages/AdminProductDetails";
import CreateApple from "./pages/CreateApple";
import ChangePassword from "./pages/ChangePassword";
import AdminContact from "./pages/AdminContact";

// Import your Navbars
import Navbar from "./components/Navbar";
import AdminNavbar from "./components/AdminNavbar";
import EmailVerificationBanner from "./components/EmailVerificationBanner";

// Import the ContactProvider from your context file
import { ContactProvider } from "./context/ContactUpdates";
import { UserProvider } from "./context/UserContext";

function AppContent() {
  const location = useLocation();

  // Routes that should display the AdminNavbar
  const adminRoutes = [
    "/admin/contact",
    "/admin-dashboard",
    "/admin-home",
    "/admin-products",
    "/admin/edit-apple",
    "/admin/create-apple",
    "/admin/apple",
    "/admin/change-password",
  ];

  // If the current path starts with one of these, show the AdminNavbar
  const isAdminRoute = adminRoutes.some((route) =>
    location.pathname.startsWith(route)
  );

  return (
    <>
      {isAdminRoute ? <AdminNavbar /> : <Navbar />}
      <EmailVerificationBanner />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/data-view" element={<DataView />} />
        <Route path="/products" element={<Products />} />
        <Route path="/community" element={<Community />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/search" element={<Search />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/user-signup" element={<UserSignup />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/settings" element={<UserSettings />} />
        <Route path="/fun" element={<Fun />} /> {/* Apple Catcher game */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/admin-home" element={<AdminHome />} />
        <Route path="/admin-products" element={<AdminProducts />} />
        
        {/* Public Apple details */}
        <Route path="/apple/:id" element={<AppleDetails />} />
        
        {/* Admin apple details page */}
        <Route path="/admin/apple/:id" element={<AdminAppleDetails />} />
        
        {/* Admin edit page */}
        <Route path="/admin/edit-apple/:id" element={<AdminProductDetails />} />
        
        {/* Create new apple page */}
        <Route path="/admin/create-apple" element={<CreateApple />} />
        
        {/* Change password page */}
        <Route path="/admin/change-password" element={<ChangePassword />} />
        
        {/* Admin contact page (editable) */}
        <Route path="/admin/contact" element={<AdminContact />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ContactProvider>
      <UserProvider>
        <Router>
          <AppContent />
        </Router>
      </UserProvider>
    </ContactProvider>
  );
}
