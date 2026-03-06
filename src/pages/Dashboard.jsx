import React, { useState, useEffect } from 'react';
import { Building2, Bell, CheckCircle, DollarSign, ShoppingCart, Package } from 'lucide-react';

const Dashboard = ({ formData, twoFactorEnabled, resetApp }) => {
  const [showSuccess, setShowSuccess] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSuccess(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Building2 className="text-blue-600" size={32} />
            <div>
              <h1 className="hidden md:block text-xl font-bold text-gray-900">SME Business App</h1>
              <p className="hidden md:block text-sm text-gray-600">{formData.businessName || 'My Business'}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button type="button" className="p-2 hover:bg-gray-100 rounded-lg">
              <Bell size={20} className="text-gray-600" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                {formData.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{formData.name}</p>
                <p className="text-xs text-gray-600">{formData.role}</p>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {showSuccess && (
          <div 
            className={`bg-green-50 border border-green-200 rounded-lg p-6 mb-8 transition-all duration-500 ease-in-out ${
              showSuccess ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            }`}
          >
            <div className="flex items-start gap-4">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg font-bold text-green-900 mb-1">Authentication Successful!</h3>
                <p className="text-green-700 text-sm">
                  You've successfully logged into your SME Business Management Dashboard. All security checks passed (FR9, S1-S7).
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6 mb-8 transition-all duration-500 ease-in-out">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Revenue</h3>
              <DollarSign className="text-green-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">₦450,000</p>
            <p className="text-sm text-gray-600 mt-1">This month</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Orders</h3>
              <ShoppingCart className="text-blue-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">127</p>
            <p className="text-sm text-gray-600 mt-1">Total orders</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-700">Products</h3>
              <Package className="text-purple-600" size={24} />
            </div>
            <p className="text-3xl font-bold text-gray-900">45</p>
            <p className="text-sm text-gray-600 mt-1">In inventory</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Security Features Active</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="text-green-600" size={20} />
              <span className="text-gray-700">AES-256 Encryption (S1)</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="text-green-600" size={20} />
              <span className="text-gray-700">Role-Based Access Control (S2)</span>
            </div>
            {twoFactorEnabled && (
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle className="text-green-600" size={20} />
                <span className="text-gray-700">Two-Factor Authentication Enabled (S3)</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm">
              <CheckCircle className="text-green-600" size={20} />
              <span className="text-gray-700">Audit Logging Active (S5)</span>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={resetApp}
            className="text-blue-600 hover:underline"
          >
            Logout & Return to Start
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
