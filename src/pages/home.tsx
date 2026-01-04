import App from "../components/App";
import React from 'react';
import { Search, Bell,Clock, ChevronDown, ChevronDownSquare, ChevronDownCircle, Sidebar } from 'lucide-react';
import FullDashboard from "../components/full/DashboardXFull";

export default function HomePage() {
  return <div className="min-h-screen  bg-gradient-to-b from-gray-100 to-gray-200 flex">
    <div className="w-[280px] bg-white">
        <Sidebar />
    </div>

    <div className="flex-1 p-8">
         <FullDashboard/>
        {/* <HeaderComponents />
        <main className="py-8">
            <DashboardCards/>
            <DashboardX/>
        </main> */}
    </div>
  </div>
}


const HeaderComponents = () => {
  return (
    <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Search anything here..."
              className="w-full pl-14 pr-6 py-4 rounded-full bg-white shadow-sm border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-600 placeholder-gray-400"
            />
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          {/* Notification Bell */}
          <button className="relative p-3 rounded-full bg-white shadow-sm hover:shadow-md transition-shadow">
            <Bell className="w-6 h-6 text-gray-700" />
            <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-blue-500 rounded-full border-2 border-white"></span>
          </button>

          {/* User Profile */}
          <button className="flex items-center gap-3 pl-2 pr-4 py-1 rounded-full bg-white shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1571513722275-4b41940f54b8?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Peter Gross"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-left">
              <div className="font-medium text-gray-900">Peter Gross</div>
              <div className="text-sm text-gray-500">Driver</div>
            </div>
            <ChevronDownCircle className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
  );
};









