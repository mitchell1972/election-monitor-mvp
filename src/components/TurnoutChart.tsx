'use client';

import { pollingStations } from '@/data/mockData';

export default function TurnoutChart() {
  const sortedStations = [...pollingStations].sort(
    (a, b) => (b.votesRecorded / b.registeredVoters) - (a.votesRecorded / a.registeredVoters)
  );

  const maxVoters = Math.max(...pollingStations.map(s => s.registeredVoters));

  return (
    <div className="bg-white rounded-xl border border-gray-200">
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Voter Turnout by Station</h3>
      </div>
      <div className="p-4 space-y-3">
        {sortedStations.map((station) => {
          const turnout = Math.round((station.votesRecorded / station.registeredVoters) * 100);
          const barWidth = (station.registeredVoters / maxVoters) * 100;

          return (
            <div key={station.id}>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-gray-700 font-medium truncate max-w-[200px]">{station.name}</span>
                <span className="text-gray-500 font-mono">{turnout}%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-3" style={{ width: `${barWidth}%` }}>
                <div
                  className={`h-3 rounded-full transition-all ${
                    turnout >= 80 ? 'bg-green-500' : turnout >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${turnout}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="px-4 pb-4 flex items-center gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> &gt;80%</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> 50-80%</div>
        <div className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> &lt;50%</div>
      </div>
    </div>
  );
}
