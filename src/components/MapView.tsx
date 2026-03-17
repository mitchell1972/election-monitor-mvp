'use client';

import { pollingStations } from '@/data/mockData';

const statusColors = {
  active: 'bg-green-500',
  alert: 'bg-red-500',
  inactive: 'bg-gray-400',
  closed: 'bg-blue-500',
};

const statusLabels = {
  active: 'Active',
  alert: 'Alert',
  inactive: 'Inactive',
  closed: 'Closed',
};

export default function MapView() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Live Polling Station Map</h3>
        <div className="flex items-center gap-4 text-xs">
          {Object.entries(statusColors).map(([status, color]) => (
            <div key={status} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${color}`}></span>
              <span className="text-gray-600">{statusLabels[status as keyof typeof statusLabels]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-green-50 to-blue-50 h-[400px] overflow-hidden">
        {/* Kenya map outline (simplified SVG) */}
        <svg viewBox="0 0 800 600" className="absolute inset-0 w-full h-full opacity-10">
          <path d="M400 50 L550 100 L600 200 L650 350 L600 500 L450 550 L300 500 L200 400 L250 250 L300 100 Z"
            fill="currentColor" className="text-green-800" />
        </svg>

        {/* Polling station markers */}
        {pollingStations.map((station, index) => {
          const x = 100 + (index % 4) * 180 + (index > 3 ? 50 : 0);
          const y = 60 + Math.floor(index / 4) * 180 + (index % 2 === 0 ? 20 : 0);
          const turnout = Math.round((station.votesRecorded / station.registeredVoters) * 100);

          return (
            <div
              key={station.id}
              className="absolute group cursor-pointer"
              style={{ left: `${(x / 800) * 100}%`, top: `${(y / 600) * 100}%` }}
            >
              <div className="relative">
                <div className={`w-5 h-5 rounded-full ${statusColors[station.status]} border-2 border-white shadow-lg
                  ${station.status === 'alert' ? 'animate-pulse' : ''}`}
                />
                {/* Tooltip */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs rounded-lg p-3
                  opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-10 shadow-xl">
                  <p className="font-bold">{station.name}</p>
                  <p className="text-gray-300">{station.county} - {station.constituency}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span>Turnout: {turnout}%</span>
                    <span>Agents: {station.agentsAssigned.length}</span>
                  </div>
                  <div className="mt-1">
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div className="bg-green-400 h-1.5 rounded-full" style={{ width: `${turnout}%` }}></div>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45 w-2 h-2 bg-gray-900"></div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Live indicator */}
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/90 backdrop-blur rounded-full px-3 py-1.5 shadow">
          <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          <span className="text-xs font-medium text-gray-700">LIVE</span>
        </div>
      </div>
    </div>
  );
}
