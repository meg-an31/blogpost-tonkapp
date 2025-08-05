import React from "react";
import { useAuthStore } from "../stores/authStore";
import { ColorScheme } from "../stores/userStore";
import Navigation from "../components/Navigation";
import { useSessionStore } from "../stores/sessionStore";

/**
 * A simple Hello World view component that demonstrates basic layout and styling

*/
const HelloWorld = () => {
  const currentUser = useSessionStore((state) => state.currentUser);
  //document.documentElement.style.setProperty('--all-text-color', currentUser.colorScheme.textColor);
    //document.documentElement.style.setProperty('--all-bg-color', currentUser.colorScheme.backgroundColor);
  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      {/* Main Content */}
      <main className="p-4 md:p-6 lg:p-8">
        <section className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="mb-4">
              <h1 className="text-3xl font-bold text-gray-900">Hello World</h1>
            </div>
            <div>
              <p className="text-gray-600">
                Welcome to your new Tonk application!
              </p>
              {currentUser && (
                <p className="text-gray-600 mt-2">
                  You are logged in as <strong>{currentUser.username}</strong>
                </p>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default HelloWorld;
