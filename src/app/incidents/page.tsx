'use client';

import { useState } from 'react';
import { incidents } from '@/data/mockData';

const severityStyles = {
  low: 'bg-blue-100 text-blue-700 border-blue-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  critical: 'bg-red-100 text-red-700 border-red-200',
};

const statusStyles = {
  reported: 'bg-gray-100 text-gray-700',
  investigating: 'bg-yellow-100 text-yellow-700',
  resolved: 'bg-green-100 text-green-700',
  escalated: 'bg-red-100 text-red-700',
};

const typeIcons = {
  violence: '🔴',
  irregularity: '📋',
  equipment: '🔧',
  delay: '⏰',
  intimidation: '⚠️',
  other: '📌',
};

export default function IncidentsPage() {
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedIncident, setSelectedIncident] = useState<string | null>(null);

  const filtered = incidents.filter(i => {
    if (severityFilter !== 'all' && i.severity !== severityFilter) return false;
    if (statusFilter !== 'all' && i.status !== statusFilter) return false;
    return true;
  });

  const selected = incidents.find(i => i.id === selectedIncident);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Incident Management</h1>
          <p className="text-sm text-gray-500 mt-1">
            {incidents.filter(i => i.status !== 'resolved').length} active incidents &middot;
            {incidents.filter(i => i.severity === 'critical').length} critical
          </p>
        </div>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
          + Report Incident
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1">
          {['all', 'critical', 'high', 'medium', 'low'].map((s) => (
            <button
              key={s}
              onClick={() => setSeverityFilter(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                severityFilter === s ? 'bg-red-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {s === 'all' ? 'All Severity' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1">
          {['all', 'reported', 'investigating', 'escalated', 'resolved'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                statusFilter === s ? 'bg-red-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {s === 'all' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {filtered.map((incident) => (
            <div
              key={incident.id}
              onClick={() => setSelectedIncident(incident.id)}
              className={`bg-white rounded-xl border p-4 cursor-pointer transition-all hover:shadow-md ${
                selectedIncident === incident.id ? 'border-red-300 ring-2 ring-red-100' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1">
                  <span className="text-xl mt-0.5">{typeIcons[incident.type]}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${severityStyles[incident.severity]}`}>
                        {incident.severity.toUpperCase()}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusStyles[incident.status]}`}>
                        {incident.status}
                      </span>
                      <span className="text-xs text-gray-400">{incident.id}</span>
                    </div>
                    <p className="font-semibold text-gray-900">{incident.title}</p>
                    <p className="text-sm text-gray-500 mt-1 line-clamp-2">{incident.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>📍 {incident.stationName}</span>
                      <span>👤 {incident.reportedBy}</span>
                      <span>🕐 {new Date(incident.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                {incident.media.length > 0 && (
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {incident.media.length} file{incident.media.length > 1 ? 's' : ''}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          {selected ? (
            <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-6">
              <h3 className="font-bold text-gray-900 mb-4">Incident Details</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-500 text-xs font-medium mb-1">INCIDENT ID</p>
                  <p className="font-mono text-gray-900">{selected.id}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-medium mb-1">TITLE</p>
                  <p className="text-gray-900">{selected.title}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-medium mb-1">DESCRIPTION</p>
                  <p className="text-gray-700">{selected.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-500 text-xs font-medium mb-1">SEVERITY</p>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium border ${severityStyles[selected.severity]}`}>
                      {selected.severity}
                    </span>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs font-medium mb-1">STATUS</p>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusStyles[selected.status]}`}>
                      {selected.status}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-medium mb-1">REPORTED BY</p>
                  <p className="text-gray-900">{selected.reportedBy} ({selected.reporterRole})</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-medium mb-1">STATION</p>
                  <p className="text-gray-900">{selected.stationName}</p>
                </div>
                {selected.escalatedTo && (
                  <div>
                    <p className="text-gray-500 text-xs font-medium mb-1">ESCALATED TO</p>
                    <p className="text-gray-900">{selected.escalatedTo}</p>
                  </div>
                )}
                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button className="flex-1 text-xs bg-yellow-100 text-yellow-700 py-2 rounded-lg hover:bg-yellow-200 font-medium">
                    Investigate
                  </button>
                  <button className="flex-1 text-xs bg-red-100 text-red-700 py-2 rounded-lg hover:bg-red-200 font-medium">
                    Escalate
                  </button>
                  <button className="flex-1 text-xs bg-green-100 text-green-700 py-2 rounded-lg hover:bg-green-200 font-medium">
                    Resolve
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
              <p className="text-3xl mb-3">📋</p>
              <p className="text-gray-500 text-sm">Select an incident to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
