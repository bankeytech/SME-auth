import React from 'react';
import { CheckCircle } from 'lucide-react';

const ResetSentPage = ({ setCurrentView, formData }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 p-4 rounded-full">
            <CheckCircle className="text-green-600" size={48} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2">Check Your Email</h2>
        <p className="text-gray-600 mb-6">
          We've sent a password reset link to <strong>{formData.email}</strong>
        </p>

        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setCurrentView('login')}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
          >
            Back to Login
          </button>

          <p className="text-sm text-gray-600">
            Didn't receive the email?{' '}
            <button type="button" className="text-blue-600 hover:underline font-semibold">
              Resend
            </button>
          </p>
        </div>

        <div className="mt-6 p-4 bg-yellow-50 rounded-lg text-xs text-gray-600">
          The reset link will expire in 1 hour for security purposes
        </div>
      </div>
    </div>
  );
};

export default ResetSentPage;
