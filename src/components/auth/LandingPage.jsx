import React from 'react';
import { Building2 } from 'lucide-react';

const LandingPage = ({ setCurrentView }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Building2 className="text-blue-600" size={64} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">SME Business App</h1>
          <p className="text-gray-600">Manage your business with ease</p>
        </div>
        <div className="space-y-4">
          <button
            onClick={() => setCurrentView('login')}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
          >
            Sign In
          </button>
          <button
            onClick={() => setCurrentView('register')}
            className="w-full bg-white text-blue-600 py-3 rounded-lg font-semibold border-2 border-blue-600 hover:bg-blue-50 transition-all"
          >
            Create Account
          </button>
        </div>
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600">Trusted by SMEs across Nigeria</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
