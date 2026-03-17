'use client';

import { useState } from 'react';
import { agents } from '@/data/mockData';

const statusStyles = {
  active: 'bg-green-100 text-green-700',
  offline: 'bg-gray-100 text-gray-700',
  break: 'bg-yellow-100 text-yellow-700',
  alert: 'bg-red-100 text-red-700',
};

const roleLabels = {
  polling_agent: 'Polling Agent',
  supervisor: 'Supervisor',
  security: 'Security',
  admin: 'Admin',
};

const roleColors = {
  polling_agent: 'bg-blue-100 text-blue-700',
  supervisor: 'bg-purple-100 text-purple-700',
  security: 'bg-orange-100 text-orange-700',
  admin: 'bg-green-100 text-green-700',
};

export default function AgentsPage() {
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = agents.filter(a => {
    if (roleFilter !== 'all' && a.role !== roleFilter) return false;
    if (statusFilter !== 'all' && a.status !== statusFilter) return false;
    return true;
  });

  const activeCount = agents.filter(a => a.status === 'active').length;
  const checkedInCount = agents.filter(a => a.checkedIn).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Field Agents</h1>
          <p className="text-sm text-gray-500 mt-1">
            {activeCount} active &middot; {checkedInCount} checked in &middot; {agents.length} total
          </p>
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
          + Add Agent
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1">
          {['all', 'polling_agent', 'supervisor', 'security'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                roleFilter === r ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {r === 'all' ? 'All Roles' : roleLabels[r as keyof typeof roleLabels]}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1">
          {['all', 'active', 'offline', 'break', 'alert'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                statusFilter === s ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {s === 'all' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((agent) => (
          <div key={agent.id} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-600">
                  {agent.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{agent.name}</p>
                  <p className="text-xs text-gray-500">{agent.id}</p>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusStyles[agent.status]}`}>
                {agent.status}
              </span>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Role</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleColors[agent.role]}`}>
                  {roleLabels[agent.role]}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Station</span>
                <span className="text-gray-700 text-xs text-right max-w-[180px] truncate">{agent.stationName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Check-in</span>
                <span className={`text-xs font-medium ${agent.checkedIn ? 'text-green-600' : 'text-red-600'}`}>
                  {agent.checkedIn ? `✓ ${agent.checkInTime ? new Date(agent.checkInTime).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : ''}` : '✗ Not checked in'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Last Activity</span>
                <span className="text-xs text-gray-600">
                  {new Date(agent.lastActivity).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-3 border-t border-gray-100">
              <button className="flex-1 text-xs bg-gray-100 text-gray-700 py-1.5 rounded-lg hover:bg-gray-200 transition-colors">
                Message
              </button>
              <button className="flex-1 text-xs bg-green-50 text-green-700 py-1.5 rounded-lg hover:bg-green-100 transition-colors">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
