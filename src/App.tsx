import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { HelloWorld, Auth, UserProfile, PostWriting, Browse, PostDetail } from "./views";
import ProtectedRoute from "./components/ProtectedRoute";
import ThemeProvider from "./components/ThemeProvider";
import { useAuthStore } from "./stores/authStore";

const App: React.FC = () => {

  return (
    <ThemeProvider>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Auth />} />
        <Route path="/posts/:id" element={<PostDetail />} />
        
        {/* Protected routes */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <HelloWorld />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/post-writing" 
          element={
            <ProtectedRoute>
              <PostWriting />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          } 
        />
         <Route 
          path="/browse" 
          element={
            <ProtectedRoute>
              <Browse />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </ThemeProvider>
  );
};

export default App;
