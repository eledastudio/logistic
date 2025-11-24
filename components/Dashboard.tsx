
import React, { useState } from 'react';
import { User, UserRole, Shipment } from '../types';
import { LayoutDashboard, Box, Truck, DollarSign, LogOut, Menu, X, Activity, Users, AlertCircle, TrendingUp, Search, MapPin, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getShipmentByTracking } from '../services/mockService';
import StoreKeeperView from './roles/StoreKeeper';
import LoaderView from './roles/Loader';
import DriverView from './roles/Driver';
import FinanceView from './roles/Finance';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeView, setActiveView] = useState<string>('dashboard');
  
  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResult, setSearchResult] = useState<Shipment | null>(null);
  const [searchError, setSearchError] = useState('');

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setSearchResult(null);
    
    if (!searchQuery.trim()) return;

    const result = getShipmentByTracking(searchQuery);
    if (result) {
      setSearchResult(result);
    } else {
      setSearchError(`No shipment found with ID: ${searchQuery}`);
    }
  };

  const closeSearch = () => {
    setSearchResult(null);
    setSearchQuery('');
    setSearchError('');
  }

  // Mock Data for Admin Chart
  const adminChartData = [
    { name: 'Mon', shipments: 12 },
    { name: 'Tue', shipments: 19 },
    { name: 'Wed', shipments: 15 },
    { name: 'Thu', shipments: 22 },
    { name: 'Fri', shipments: 25 },
    { name: 'Sat', shipments: 18 },
    { name: 'Sun', shipments: 10 },
  ];

  const renderContent = () => {
    // Simple Admin logic: Admin can see everything. Other roles are restricted.
    if (activeView === 'store' || (user.role === UserRole.STORE_KEEPER)) return <StoreKeeperView />;
    if (activeView === 'loader' || (user.role === UserRole.LOADER)) return <LoaderView />;
    if (activeView === 'driver' || (user.role === UserRole.DRIVER)) return <DriverView />;
    if (activeView === 'finance' || (user.role === UserRole.FINANCE)) return <FinanceView />;
    
    // Robust Admin Dashboard View
    if (user.role === UserRole.ADMIN) {
      return (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold text-gray-800">Executive Overview</h2>
             <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium flex items-center gap-1">
                <Activity className="w-3 h-3" /> Live System
             </span>
          </div>

          {/* Module Access Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <DashboardCard 
              title="Store Operations" 
              icon={<Box className="w-8 h-8 text-white" />} 
              color="bg-blue-600" 
              onClick={() => setActiveView('store')} 
              stats="12 New Today"
            />
            <DashboardCard 
              title="Loading Operations" 
              icon={<LayoutDashboard className="w-8 h-8 text-white" />} 
              color="bg-orange-600" 
              onClick={() => setActiveView('loader')} 
              stats="5 Trucks Ready"
            />
            <DashboardCard 
              title="Driver / Transit" 
              icon={<Truck className="w-8 h-8 text-white" />} 
              color="bg-emerald-600" 
              onClick={() => setActiveView('driver')} 
              stats="8 Active Trips"
            />
            <DashboardCard 
              title="Finance & Reports" 
              icon={<DollarSign className="w-8 h-8 text-white" />} 
              color="bg-purple-600" 
              onClick={() => setActiveView('finance')} 
              stats="₦1.2M Collected"
            />
          </div>

          {/* Admin Detailed System Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Stats & Health */}
             <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                 <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
                    <div className="flex items-center gap-2">
                        <TrendingUp className="text-brand-orange" />
                        <h3 className="text-lg font-bold text-gray-800">Weekly Volume Analysis</h3>
                    </div>
                    <select className="text-xs border-gray-300 rounded border p-1">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                    </select>
                 </div>
                 
                 <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={adminChartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis axisLine={false} tickLine={false} />
                            <Tooltip cursor={{fill: '#f3f4f6'}} />
                            <Bar dataKey="shipments" fill="#ea580c" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                 </div>
             </div>

             {/* Alerts & Notifications */}
             <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <AlertCircle className="text-red-500" />
                    Action Items
                </h3>
                <div className="space-y-4">
                    <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                        <p className="text-sm text-red-800 font-bold">Customs Delay</p>
                        <p className="text-xs text-red-600 mt-1">Truck TRK-002 held at Benin Border for inspection.</p>
                    </div>
                    <div className="p-3 bg-orange-50 rounded-lg border border-orange-100">
                        <p className="text-sm text-orange-800 font-bold">Pending Approvals</p>
                        <p className="text-xs text-orange-600 mt-1">3 Heavy Weight shipments require admin override.</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-100">
                        <p className="text-sm text-blue-800 font-bold">System Maintenance</p>
                        <p className="text-xs text-blue-600 mt-1">Scheduled backup at 02:00 AM.</p>
                    </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-100">
                    <h4 className="text-xs font-bold text-gray-500 uppercase mb-2">Staff Overview</h4>
                    <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-600">Active Users</span>
                        <span className="font-bold">8/12</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">System Load</span>
                        <span className="font-bold text-green-600">Normal (12%)</span>
                    </div>
                </div>
             </div>
          </div>
        </div>
      );
    }

    return <div className="p-4">Select a module from the sidebar.</div>;
  };

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-dark text-white transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-gray-800 flex justify-between items-center">
            <div>
              <h1 className="font-display font-bold text-xl tracking-wide">BABTEE</h1>
              <p className="text-xs text-gray-400">Internal System</p>
            </div>
            <button onClick={toggleSidebar} className="lg:hidden text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="p-6">
            <div className="mb-8">
              <p className="text-xs uppercase text-gray-500 font-bold mb-4">Current User</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-orange flex items-center justify-center font-bold text-white">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold">{user.name}</p>
                  <p className="text-xs text-gray-400 capitalize">{user.role.replace('_', ' ').toLowerCase()}</p>
                </div>
              </div>
            </div>

            <nav className="space-y-2">
              {user.role === UserRole.ADMIN && (
                <NavItem active={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} icon={<LayoutDashboard size={20} />} label="Overview" />
              )}
              {(user.role === UserRole.ADMIN || user.role === UserRole.STORE_KEEPER) && (
                <NavItem active={activeView === 'store'} onClick={() => setActiveView('store')} icon={<Box size={20} />} label="Warehouse Entry" />
              )}
              {(user.role === UserRole.ADMIN || user.role === UserRole.LOADER) && (
                <NavItem active={activeView === 'loader'} onClick={() => setActiveView('loader')} icon={<LayoutDashboard size={20} />} label="Load Trucks" />
              )}
              {(user.role === UserRole.ADMIN || user.role === UserRole.DRIVER) && (
                <NavItem active={activeView === 'driver'} onClick={() => setActiveView('driver')} icon={<Truck size={20} />} label="Transit Update" />
              )}
              {(user.role === UserRole.ADMIN || user.role === UserRole.FINANCE) && (
                <NavItem active={activeView === 'finance'} onClick={() => setActiveView('finance')} icon={<DollarSign size={20} />} label="Finance & Report" />
              )}
            </nav>
          </div>

          <div className="mt-auto p-6 border-t border-gray-800">
            <button onClick={onLogout} className="flex items-center gap-3 text-gray-400 hover:text-white transition w-full">
              <LogOut size={20} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 lg:px-8 relative z-20">
          <div className="flex items-center gap-4">
             <button onClick={toggleSidebar} className="lg:hidden text-gray-500 hover:text-gray-900">
                <Menu className="w-6 h-6" />
             </button>
          </div>
          
          <div className="ml-auto flex items-center gap-6">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100 rounded-lg px-3 py-2 border border-transparent focus-within:border-brand-orange focus-within:ring-2 focus-within:ring-orange-100 transition">
               <Search className="w-4 h-4 text-gray-400 mr-2" />
               <input
                 type="text"
                 placeholder="Search Shipment ID..."
                 className="bg-transparent border-none outline-none text-sm w-48 text-gray-700 placeholder-gray-400"
                 value={searchQuery}
                 onChange={e => setSearchQuery(e.target.value)}
               />
               {searchQuery && (
                  <button type="button" onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">
                      <X className="w-3 h-3" />
                  </button>
               )}
            </form>

            <span className="text-sm text-gray-500 hidden sm:block">System Status: <span className="text-green-500 font-bold">Online</span></span>
          </div>
        </header>

        {/* Search Results Dropdown Panel */}
        {(searchResult || searchError) && (
             <div className="mx-6 lg:mx-8 mt-4 bg-white rounded-lg shadow-xl border border-gray-200 animate-slide-in relative z-10 max-w-4xl">
                 <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50 rounded-t-lg">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        Search Result
                    </h3>
                    <button onClick={closeSearch} className="text-gray-400 hover:text-gray-700">
                        <X className="w-5 h-5" />
                    </button>
                 </div>
                 
                 <div className="p-6">
                     {searchError ? (
                         <div className="text-red-500 flex items-center gap-2">
                             <AlertCircle className="w-5 h-5" />
                             {searchError}
                         </div>
                     ) : searchResult && (
                         <div className="grid md:grid-cols-2 gap-8">
                             <div>
                                 <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Tracking Number</p>
                                        <p className="text-2xl font-display font-bold text-brand-orange">{searchResult.trackingNumber}</p>
                                    </div>
                                    <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold uppercase">
                                        {searchResult.status}
                                    </span>
                                 </div>
                                 <div className="space-y-3">
                                     <div className="flex items-center gap-3 text-sm">
                                         <MapPin className="w-4 h-4 text-gray-400" />
                                         <span className="font-bold text-gray-700">{searchResult.currentLocation}</span>
                                     </div>
                                     <div className="flex items-center gap-3 text-sm">
                                         <Box className="w-4 h-4 text-gray-400" />
                                         <span className="text-gray-600">{searchResult.description} ({searchResult.weightClass})</span>
                                     </div>
                                 </div>
                             </div>
                             <div>
                                 <h4 className="font-bold text-gray-700 mb-3 border-b pb-1">Recent Activity</h4>
                                 <div className="space-y-4 max-h-40 overflow-y-auto">
                                     {searchResult.history.slice(0, 3).map((h, i) => (
                                         <div key={i} className="flex gap-3">
                                             <div className="mt-1">
                                                 <div className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-brand-orange' : 'bg-gray-300'}`}></div>
                                             </div>
                                             <div>
                                                 <p className="text-xs text-gray-500 flex items-center gap-1">
                                                     <Clock className="w-3 h-3" />
                                                     {new Date(h.timestamp).toLocaleDateString()}
                                                 </p>
                                                 <p className="text-sm font-medium text-gray-800">{h.status}</p>
                                                 <p className="text-xs text-gray-500">{h.location}</p>
                                             </div>
                                         </div>
                                     ))}
                                 </div>
                             </div>
                         </div>
                     )}
                 </div>
             </div>
        )}

        <div className="flex-1 overflow-auto p-6 lg:p-8">
          <div className="max-w-7xl mx-auto animate-slide-in">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ active, onClick, icon, label }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
      active ? 'bg-brand-orange text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    {icon}
    {label}
  </button>
);

const DashboardCard = ({ title, icon, color, onClick, stats }: any) => (
  <button onClick={onClick} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition text-left w-full group relative overflow-hidden">
    <div className="flex justify-between items-start">
        <div className={`${color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
        </div>
        {stats && <span className="text-xs font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded">{stats}</span>}
    </div>
    <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
    <p className="text-sm text-gray-500 group-hover:text-brand-orange transition-colors">Access module &rarr;</p>
  </button>
);

export default Dashboard;
