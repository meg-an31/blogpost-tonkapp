import React, { useState, useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { useUserStore } from '../stores/userStore';;
import Navigation from '../components/Navigation';
import ColorPicker from '../components/ColorPicker';
import { useSessionStore } from '../stores/sessionStore';

/**
 * UserProfile view component
 * 
 * A view for displaying user profile information and account management.
 * This view shows the current user's details and provides logout functionality.
 * 
 * @example
 * <UserProfile />
 */
const UserProfile: React.FC = () => {
  const { logout } = useAuthStore();
  const currentUser = useSessionStore((state) => state.currentUser);
  const { updateColorScheme } = useUserStore();
  //const {setCurrentUser} = useSessionStore();
  alert(currentUser.id);

  const handleLogout = () => {
    logout();
  };
  //document.documentElement.style.setProperty('--all-text-color', currentUser.colorScheme.textColor);
    //document.documentElement.style.setProperty('--all-bg-color', currentUser.colorScheme.backgroundColor);
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="p-4 md:p-6 lg:p-8">
          <section className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Profile</h1>
              <p className="text-gray-600">No user information available.</p>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <main className="p-4 md:p-6 lg:p-8">
        <section className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
              <p className="text-gray-600 mt-2">Manage your account information</p>
            </div>

            <div className="space-y-6">
              {/* User Information */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Account Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Username
                    </label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
                      {currentUser.username}
                    </p>
                  </div>
                  
                  {currentUser.email && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
                        {currentUser.email}
                      </p>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Member Since
                    </label>
                    <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
                      {new Date(currentUser.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  {currentUser.lastLoginAt && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Last Login
                      </label>
                      <p className="text-gray-900 bg-gray-50 px-3 py-2 rounded-md">
                        {new Date(currentUser.lastLoginAt).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Color Scheme Customization */}
              <div className="border-b border-gray-200 pb-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Color Scheme</h2>
                <p className="text-gray-600 mb-4">
                  Customize the appearance of your application by choosing your preferred colors.
                </p>
                
                <div className="space-y-4">
                  <ColorPicker
                    value={"000000"}
                    onChange={(color) => { updateColorScheme({ backgroundColor: color }, currentUser)}}
                    label="Background Color"
                  />
                  
                  <ColorPicker
                    value={"000000"}
                    onChange={(color) => { updateColorScheme({ textColor: color }, currentUser)} }
                    label="Text Color"
                  />
                  
                  
                </div>
              </div>

              {/* Account Actions */}
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Account Actions</h2>
                
                <div className="space-y-3">
                  <button
                    onClick={handleLogout}
                    className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default UserProfile; 