import React, { useState, useEffect } from 'react';
import { getShipments, updateShipmentStatus } from '../../services/mockService';
import { Shipment, ShipmentStatus, LOCATIONS } from '../../types';
import { MapPin, Navigation, Radio } from 'lucide-react';

const DriverView: React.FC = () => {
  // In a real app, this would track a Manifest ID. Here we just grab all "IN TRANSIT" or "LOADED" items.
  const [activeCargo, setActiveCargo] = useState<Shipment[]>([]);
  const [currentLocation, setCurrentLocation] = useState(LOCATIONS[0]);

  const refreshData = () => {
    const all = getShipments();
    // Driver cares about stuff Loaded or Moving
    setActiveCargo(all.filter(s => 
      s.status === ShipmentStatus.LOADED || 
      s.status === ShipmentStatus.IN_TRANSIT ||
      s.status === ShipmentStatus.ARRIVED_BORDER
    ));
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleUpdateLocation = () => {
    if (activeCargo.length === 0) return;

    let newStatus = ShipmentStatus.IN_TRANSIT;
    if (currentLocation === "Freetown, Sierra Leone") {
        newStatus = ShipmentStatus.ARRIVED_DESTINATION;
    } else if (currentLocation !== "Lagos, Nigeria") {
        newStatus = ShipmentStatus.ARRIVED_BORDER;
    }

    activeCargo.forEach(item => {
        updateShipmentStatus(item.id, newStatus, currentLocation, `Driver update: Arrived at ${currentLocation}`);
    });

    alert(`System Updated: ${activeCargo.length} items marked as at ${currentLocation}. Automated tracking messages sent.`);
    refreshData();
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 text-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Navigation className="text-brand-orange" />
            Transit Control
          </h2>
          <p className="text-sm text-gray-400 mt-1">Update location for all {activeCargo.length} items on truck.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
          <div className="w-full md:w-64">
            <label className="text-xs text-gray-500 uppercase block mb-1">Current Checkpoint</label>
            <select 
              className="w-full bg-gray-800 text-white border border-gray-700 rounded p-2"
              value={currentLocation}
              onChange={(e) => setCurrentLocation(e.target.value)}
            >
              {LOCATIONS.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={handleUpdateLocation}
            className="w-full md:w-auto bg-brand-orange hover:bg-orange-600 text-white px-6 py-2 rounded font-bold transition shadow-lg shadow-orange-900/20 whitespace-nowrap"
          >
            Broadcast Location
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {activeCargo.length === 0 && (
             <div className="col-span-full text-center py-12 text-gray-400">
                 <p>No active cargo assigned to you.</p>
             </div>
        )}
        {activeCargo.map(item => (
          <div key={item.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-bl">
               {item.status}
            </div>
            <div className="flex items-center gap-3 mb-3">
               <div className="bg-gray-100 p-2 rounded-full">
                  <MapPin className="w-5 h-5 text-gray-600" />
               </div>
               <div>
                  <p className="font-bold text-gray-900">{item.trackingNumber}</p>
                  <p className="text-xs text-gray-500">{item.recipientName}</p>
               </div>
            </div>
            <div className="text-xs text-gray-500 border-t pt-2 mt-2 flex justify-between">
                <span>Current: {item.currentLocation}</span>
                <span className="flex items-center gap-1 text-green-600"><Radio className="w-3 h-3" /> Live</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DriverView;