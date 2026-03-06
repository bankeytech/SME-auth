import React from 'react';
import { Smartphone } from 'lucide-react';

const TwoFactorPage = ({ setCurrentView, formData, setFormData, errors, setErrors }) => {
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  const handle2FAVerification = () => {
    if (formData.twoFactorCode.length === 6) {
      setCurrentView('dashboard');
    } else {
      setErrors({ twoFactorCode: 'Please enter the 6-digit code' });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <div className="flex justify-center mb-6">
          <div className="bg-blue-100 p-4 rounded-full">
            <Smartphone className="text-blue-600" size={48} />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-2 text-center">Two-Factor Authentication</h2>
        <p className="text-gray-600 mb-6 text-center">Enter the 6-digit code from your authenticator app</p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 text-center">Verification Code</label>
            <input
              type="text"
              maxLength="6"
              value={formData.twoFactorCode}
              onChange={(e) => handleInputChange('twoFactorCode', e.target.value.replace(/\D/g, ''))}
              className={`w-full px-4 py-3 border rounded-lg text-center text-2xl tracking-widest focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.twoFactorCode ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="000000"
            />
            {errors.twoFactorCode && (
              <p className="text-red-500 text-sm mt-1 text-center">{errors.twoFactorCode}</p>
            )}
          </div>

          <button
            type="button"
            onClick={handle2FAVerification}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all shadow-md"
          >
            Verify
          </button>

          <button
            type="button"
            onClick={() => setCurrentView('login')}
            className="w-full text-gray-600 py-2 hover:text-gray-900"
          >
            Cancel
          </button>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg text-sm text-gray-600">
          <p className="font-semibold mb-1">2FA Required (FR9.2):</p>
          <p className="text-xs">For Admin and Business Owner accounts</p>
        </div>
      </div>
    </div>
  );
};

export default TwoFactorPage;
