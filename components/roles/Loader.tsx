import React, { useState, useEffect } from 'react';
import { getShipments, updateShipmentStatus } from '../../services/mockService';
import { Shipment, ShipmentStatus } from '../../types';
import { Package, CheckCircle, Truck, AlertTriangle, X } from 'lucide-react';

const LoaderView: React.FC = () => {
  const [warehouseItems, setWarehouseItems] = useState<Shipment[]>([]);
  const [selectedItems, setSelectedItems] = useState<Set<string>>(new Set());
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const refreshData = () => {
    const all = getShipments();
    // Filter for items that are Received but not yet Loaded
    setWarehouseItems(all.filter(s => s.status === ShipmentStatus.RECEIVED || s.status === ShipmentStatus.PACKED));
  };

  useEffect(() => {
    refreshData();
  }, []);

  const toggleSelection = (id: string) => {
    const newSet = new Set(selectedItems);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelectedItems(newSet);
  };

  const initiateLoad = () => {
    if (selectedItems.size === 0) return;
    setShowConfirmModal(true);
  };

  const confirmLoad = () => {
    selectedItems.forEach(id => {
      updateShipmentStatus(id, ShipmentStatus.LOADED, 'Lagos, Nigeria', 'Loaded onto truck for departure');
    });
    
    // In a real app, we'd use a toast notification system
    alert(`Loaded ${selectedItems.size} items successfully. Owners notified via WhatsApp.`);
    setSelectedItems(new Set());
    setShowConfirmModal(false);
    refreshData();
  };

  return (
    <div className="space-y-6 relative">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Loader Operations</h2>
        <button 
          onClick={initiateLoad}
          disabled={selectedItems.size === 0}
          className={`px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition ${
            selectedItems.size > 0 
            ? 'bg-brand-orange text-white hover:bg-orange-700 shadow-lg transform hover:scale-105' 
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Truck className="w-5 h-5" />
          Load Selected ({selectedItems.size})
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
        <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-gray-700 flex justify-between">
           <span>Inventory in Warehouse</span>
           <span className="text-sm font-normal text-gray-500">{warehouseItems.length} items waiting</span>
        </div>
        
        {warehouseItems.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-4 opacity-20" />
            <p>No items currently pending in warehouse.</p>
          </div>
        ) : (
          <ul className="divide-y divide-gray-100">
            {warehouseItems.map(item => (
              <li 
                key={item.id} 
                className={`p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50 transition ${selectedItems.has(item.id) ? 'bg-orange-50' : ''}`}
                onClick={() => toggleSelection(item.id)}
              >
                <div className={`w-6 h-6 rounded border flex items-center justify-center transition ${selectedItems.has(item.id) ? 'bg-brand-orange border-brand-orange text-white' : 'border-gray-300 bg-white'}`}>
                  {selectedItems.has(item.id) && <CheckCircle className="w-4 h-4" />}
                </div>
                <img src={item.imageUrl} alt="Load" className="w-12 h-12 rounded bg-gray-200 object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="font-bold text-gray-900">{item.trackingNumber}</p>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">{item.weightClass}</span>
                  </div>
                  <p className="text-sm text-gray-500">{item.description}</p>
                  <p className="text-xs text-gray-400 mt-1">To: {item.recipientName} (Freetown)</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden scale-100 animate-in zoom-in-95 duration-200">
            <div className="p-6 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-8 h-8 text-brand-orange" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Confirm Loading?</h3>
              <p className="text-gray-500 mb-6">
                You are about to mark <span className="font-bold text-gray-800">{selectedItems.size} items</span> as loaded onto the truck. 
                This will trigger automated WhatsApp notifications to all customers.
              </p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-lg transition"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmLoad}
                  className="flex-1 py-3 px-4 bg-brand-orange hover:bg-orange-700 text-white font-bold rounded-lg transition shadow-lg"
                >
                  Confirm & Notify
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoaderView;