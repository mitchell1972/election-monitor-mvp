'use client';

import { useState } from 'react';
import { pollingStations } from '@/data/mockData';

const statusStyles = {
  active: 'bg-green-100 text-green-700',
  alert: 'bg-red-100 text-red-700',
  inactive: 'bg-gray-100 text-gray-700',
  closed: 'bg-blue-100 text-blue-700',
};

export default function PollingStationsPage() {
  const [filter, setFilter] = useState<string>('all');
  const [search, setSearch] = useState('');

  const filtered = pollingStations.filter(s => {
    if (filter !== 'all' && s.status !== filter) return false;
    if (search && !s.name.toLowerCase().includes(search.toLowerCase()) &&
        !s.county.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Polling Stations</h1>
          <p className="text-sm text-gray-500 mt-1">{pollingStations.length} stations registered</p>
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
          + Add Station
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 mb-6">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Search stations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
          />
          <div className="flex gap-2">
            {['all', 'active', 'alert', 'closed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  filter === f ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-4 py-3 font-medium text-gray-500">Station</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Location</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Status</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Turnout</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Agents</th>
                <th className="text-left px-4 py-3 font-medium text-gray-500">Last Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((station) => {
                const turnout = Math.round((station.votesRecorded / station.registeredVoters) * 100);
                return (
                  <tr key={station.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-gray-900">{station.name}</p>
                      <p className="text-xs text-gray-500">{station.id}</p>
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-gray-700">{station.county}</p>
                      <p className="text-xs text-gray-500">{station.constituency}, {station.ward}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${statusStyles[station.status]}`}>
                        {station.status === 'alert' && '● '}{station.status.charAt(0).toUpperCase() + station.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${turnout >= 80 ? 'bg-green-500' : turnout >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                            style={{ width: `${turnout}%` }}
                          ></div>
                        </div>
                        <span className="text-xs font-mono text-gray-600">{turnout}%</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5">{station.votesRecorded}/{station.registeredVoters}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{station.agentsAssigned.length}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {new Date(station.lastUpdate).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
