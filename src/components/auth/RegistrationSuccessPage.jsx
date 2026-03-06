import React from 'react';
import { CheckCircle } from 'lucide-react';

const RegistrationSuccessPage = ({ setCurrentView, formData }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle className="text-green-600" size={48} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
        <p className="text-gray-600 mb-6">
          Welcome to SME Business App, <strong>{formData.name}</strong>!
        </p>

        <div className="bg-blue-50 p-4 rounded-lg mb-6 text-left">
          <p className="text-sm font-semibold text-gray-700 mb-2">Account Details:</p>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Business: {formData.businessName}</li>
            <li>• Email: {formData.email}</li>
            <li>• Role: {formData.role}</li>
            <li>• Status: Active</li>
          </ul>
        </div>

        <button
          type="button"
          onClick={() => setCurrentView('login')}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
        >
          Continue to Login
        </button>

        <p className="mt-4 text-sm text-gray-600">
          A verification email has been sent to your inbox
        </p>
      </div>
    </div>
  );
};

export default RegistrationSuccessPage;
