import React, { useState } from 'react';
import { addShipment } from '../../services/mockService';
import { Plus, Camera, Save } from 'lucide-react';
import { ShipmentStatus } from '../../types';

const StoreKeeperView: React.FC = () => {
  const [formData, setFormData] = useState({
    senderName: '',
    recipientName: '',
    recipientPhone: '',
    description: '',
    quantity: 1,
    fee: 0,
    weightClass: 'Medium' as const
  });
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newShipment = addShipment({
      ...formData,
      imageUrl: 'https://picsum.photos/400/300' // Placeholder for camera capture
    });
    setSuccessMsg(`Shipment Added! Tracking #: ${newShipment.trackingNumber}`);
    
    // Reset form
    setFormData({
      senderName: '',
      recipientName: '',
      recipientPhone: '',
      description: '',
      quantity: 1,
      fee: 0,
      weightClass: 'Medium'
    });
    
    setTimeout(() => setSuccessMsg(''), 5000);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Warehouse Reception</h2>
        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Store Keeper Role</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-brand-orange" />
            Register New Load
          </h3>
          
          {successMsg && (
            <div className="mb-4 p-4 bg-green-50 text-green-700 border border-green-200 rounded-lg flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sender Name</label>
                <input required type="text" className="w-full p-2 border rounded bg-gray-50" 
                  value={formData.senderName} onChange={e => setFormData({...formData, senderName: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Recipient Name</label>
                <input required type="text" className="w-full p-2 border rounded bg-gray-50" 
                  value={formData.recipientName} onChange={e => setFormData({...formData, recipientName: e.target.value})} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Recipient Phone (WhatsApp)</label>
              <input required type="tel" className="w-full p-2 border rounded bg-gray-50" placeholder="+234..." 
                value={formData.recipientPhone} onChange={e => setFormData({...formData, recipientPhone: e.target.value})} />
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Load Description</label>
               <textarea required className="w-full p-2 border rounded bg-gray-50" rows={2} 
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                 <input required type="number" min="1" className="w-full p-2 border rounded bg-gray-50" 
                    value={formData.quantity} onChange={e => setFormData({...formData, quantity: parseInt(e.target.value)})} />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Weight Class</label>
                 <select className="w-full p-2 border rounded bg-gray-50" 
                    value={formData.weightClass} onChange={e => setFormData({...formData, weightClass: e.target.value as any})}>
                    <option>Light</option>
                    <option>Medium</option>
                    <option>Heavy</option>
                 </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Fee (₦)</label>
                 <input required type="number" className="w-full p-2 border rounded bg-gray-50" 
                    value={formData.fee} onChange={e => setFormData({...formData, fee: parseInt(e.target.value)})} />
              </div>
            </div>

            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition cursor-pointer">
              <input type="file" accept="image/*" className="hidden" id="load-image" />
              <label htmlFor="load-image" className="cursor-pointer flex flex-col items-center">
                <Camera className="w-8 h-8 text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Take/Upload Picture of Load</span>
              </label>
            </div>

            <button type="submit" className="w-full bg-brand-orange text-white py-3 rounded-lg font-bold hover:bg-orange-700 transition flex items-center justify-center gap-2">
              <Save className="w-5 h-5" />
              Submit & Generate Tracking
            </button>
          </form>
        </div>

        {/* Info Panel */}
        <div className="bg-gray-900 text-white p-6 rounded-xl h-fit">
          <h3 className="font-bold mb-4 text-brand-orange">Instructions</h3>
          <ul className="space-y-3 text-sm text-gray-300">
            <li className="flex gap-2">
              <span className="bg-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs">1</span>
              Verify item count physically.
            </li>
            <li className="flex gap-2">
              <span className="bg-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs">2</span>
              Ensure phone number has WhatsApp.
            </li>
            <li className="flex gap-2">
              <span className="bg-gray-700 rounded-full w-5 h-5 flex items-center justify-center text-xs">3</span>
              Take clear photo of the packaged load.
            </li>
          </ul>
          <div className="mt-8 pt-8 border-t border-gray-700">
             <p className="text-xs text-gray-500">System Status</p>
             <p className="text-green-400 text-sm font-bold">Tracking Service Online</p>
             <p className="text-green-400 text-sm font-bold">WhatsApp API Connected</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreKeeperView;