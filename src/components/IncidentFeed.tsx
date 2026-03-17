import { incidents } from '@/data/mockData';

const severityColors = {
  low: 'bg-blue-100 text-blue-700',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
};

const statusColors = {
  reported: 'bg-gray-100 text-gray-700',
  investigating: 'bg-yellow-100 text-yellow-700',
  resolved: 'bg-green-100 text-green-700',
  escalated: 'bg-red-100 text-red-700',
};

export default function IncidentFeed() {
  const recentIncidents = [...incidents].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  ).slice(0, 4);

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900">Recent Incidents</h3>
        <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
          {incidents.filter(i => i.status !== 'resolved').length} Active
        </span>
      </div>
      <div className="divide-y divide-gray-100">
        {recentIncidents.map((incident) => (
          <div key={incident.id} className="p-4 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${severityColors[incident.severity]}`}>
                    {incident.severity.toUpperCase()}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[incident.status]}`}>
                    {incident.status}
                  </span>
                </div>
                <p className="font-medium text-sm text-gray-900 truncate">{incident.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{incident.stationName}</p>
              </div>
              <span className="text-xs text-gray-400 whitespace-nowrap">
                {new Date(incident.timestamp).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
