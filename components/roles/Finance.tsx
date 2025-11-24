import React, { useState, useEffect } from 'react';
import { getShipments, updatePaymentStatus } from '../../services/mockService';
import { Shipment, ShipmentStatus } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { DollarSign, CheckCircle, FileText } from 'lucide-react';

const FinanceView: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [viewMode, setViewMode] = useState<'list' | 'report'>('list');

  const refreshData = () => {
    setShipments(getShipments());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleCollectPayment = (id: string) => {
    if (confirm("Confirm payment received? This will close the shipment.")) {
        updatePaymentStatus(id, true);
        refreshData();
    }
  };

  // Filter for items arrived at destination but not paid
  const pendingPayment = shipments.filter(s => 
      (s.status === ShipmentStatus.ARRIVED_DESTINATION || s.status === ShipmentStatus.OFFLOADED) && !s.isPaid
  );

  // Stats for reports
  const totalRevenue = shipments.reduce((acc, curr) => acc + (curr.isPaid ? curr.fee : 0), 0);
  const pendingRevenue = shipments.reduce((acc, curr) => acc + (!curr.isPaid ? curr.fee : 0), 0);

  const chartData = [
      { name: 'Paid', value: totalRevenue },
      { name: 'Pending', value: pendingRevenue }
  ];
  const COLORS = ['#10B981', '#F59E0B'];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Finance & Collections</h2>
        <div className="flex gap-2">
           <button 
             onClick={() => setViewMode('list')}
             className={`px-4 py-2 rounded text-sm font-bold ${viewMode === 'list' ? 'bg-gray-900 text-white' : 'bg-white border text-gray-600'}`}
           >
             Collections
           </button>
           <button 
             onClick={() => setViewMode('report')}
             className={`px-4 py-2 rounded text-sm font-bold ${viewMode === 'report' ? 'bg-gray-900 text-white' : 'bg-white border text-gray-600'}`}
           >
             Reports
           </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-gray-700">Ready for Collection (Freetown)</h3>
                <span className="text-sm bg-orange-100 text-orange-800 px-2 py-1 rounded-full font-bold">
                    {pendingPayment.length} Pending
                </span>
            </div>
            {pendingPayment.length === 0 ? (
                <div className="p-12 text-center text-gray-500">No items currently waiting for payment collection.</div>
            ) : (
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 uppercase text-xs font-bold text-gray-500">
                        <tr>
                            <th className="px-6 py-3">Tracking</th>
                            <th className="px-6 py-3">Customer</th>
                            <th className="px-6 py-3">Fee</th>
                            <th className="px-6 py-3">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {pendingPayment.map(item => (
                            <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-bold">{item.trackingNumber}</td>
                                <td className="px-6 py-4">{item.recipientName}</td>
                                <td className="px-6 py-4 font-mono">₦{item.fee.toLocaleString()}</td>
                                <td className="px-6 py-4">
                                    <button 
                                        onClick={() => handleCollectPayment(item.id)}
                                        className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 flex items-center gap-1 text-xs font-bold"
                                    >
                                        <DollarSign className="w-3 h-3" />
                                        Collect
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
            {/* Financial Summary Cards */}
            <div className="col-span-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-gray-500 text-xs uppercase font-bold">Total Collected (YTD)</p>
                    <p className="text-2xl font-bold text-green-600 mt-2">₦{totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-gray-500 text-xs uppercase font-bold">Pending Revenue</p>
                    <p className="text-2xl font-bold text-orange-500 mt-2">₦{pendingRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                    <p className="text-gray-500 text-xs uppercase font-bold">Total Shipments</p>
                    <p className="text-2xl font-bold text-gray-800 mt-2">{shipments.length}</p>
                </div>
            </div>

            {/* Charts */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-80">
                <h3 className="font-bold mb-4 text-gray-700">Revenue Distribution</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 text-xs">
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-full"></div> Paid</div>
                    <div className="flex items-center gap-1"><div className="w-3 h-3 bg-orange-500 rounded-full"></div> Pending</div>
                </div>
            </div>

             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-80">
                <h3 className="font-bold mb-4 text-gray-700">Monthly Trends (Mock)</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={[
                            { name: 'Jan', amount: 400000 },
                            { name: 'Feb', amount: 300000 },
                            { name: 'Mar', amount: 500000 },
                            { name: 'Apr', amount: 200000 },
                            { name: 'May', amount: 600000 },
                        ]}
                    >
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="amount" fill="#111827" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
      )}
    </div>
  );
};

export default FinanceView;