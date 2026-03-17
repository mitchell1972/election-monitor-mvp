'use client';

import { useState } from 'react';
import { reports } from '@/data/mockData';

const typeStyles = {
  opening: 'bg-blue-100 text-blue-700',
  progress: 'bg-yellow-100 text-yellow-700',
  incident: 'bg-red-100 text-red-700',
  closing: 'bg-green-100 text-green-700',
};

const typeIcons = {
  opening: '🌅',
  progress: '📊',
  incident: '⚠️',
  closing: '🌙',
};

export default function ReportsPage() {
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filtered = reports.filter(r => {
    if (typeFilter !== 'all' && r.type !== typeFilter) return false;
    return true;
  });

  const sorted = [...filtered].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Station Reports</h1>
          <p className="text-sm text-gray-500 mt-1">{reports.length} reports submitted</p>
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors flex items-center gap-2">
          Export CSV
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <div className="flex gap-1 bg-white rounded-lg border border-gray-200 p-1">
          {['all', 'opening', 'progress', 'incident', 'closing'].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                typeFilter === t ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {(['opening', 'progress', 'incident', 'closing'] as const).map((type) => (
          <div key={type} className={`rounded-xl p-4 ${typeStyles[type]} border border-opacity-30`}>
            <div className="flex items-center gap-2 mb-1">
              <span>{typeIcons[type]}</span>
              <span className="text-xs font-medium uppercase">{type}</span>
            </div>
            <p className="text-2xl font-bold">{reports.filter(r => r.type === type).length}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {sorted.map((report) => (
          <div key={report.id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1">
                <span className="text-2xl">{typeIcons[report.type]}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${typeStyles[report.type]}`}>
                      {report.type.charAt(0).toUpperCase() + report.type.slice(1)} Report
                    </span>
                    <span className="text-xs text-gray-400">{report.id}</span>
                  </div>
                  <p className="font-semibold text-gray-900">{report.stationName}</p>
                  <p className="text-sm text-gray-600 mt-1">{report.notes}</p>

                  <div className="flex flex-wrap gap-3 mt-3">
                    {Object.entries(report.data).map(([key, value]) => (
                      <div key={key} className="bg-gray-50 rounded-lg px-3 py-1.5">
                        <p className="text-xs text-gray-500">{key.replace(/([A-Z])/g, ' $1').trim()}</p>
                        <p className="text-sm font-medium text-gray-900">{String(value)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="text-right text-xs text-gray-500 whitespace-nowrap">
                <p>{new Date(report.timestamp).toLocaleDateString()}</p>
                <p>{new Date(report.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</p>
                <p className="mt-1 text-gray-400">by {report.submittedBy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
