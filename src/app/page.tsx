import StatsCard from '@/components/StatsCard';
import MapView from '@/components/MapView';
import IncidentFeed from '@/components/IncidentFeed';
import TurnoutChart from '@/components/TurnoutChart';
import { dashboardStats } from '@/data/mockData';

export default function DashboardPage() {
  const activeIncidents = dashboardStats.totalIncidents - 1;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Election Day Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">
            General Election 2024 &middot; Live Monitoring
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-medium border border-green-200">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            System Online
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="Active Stations"
          value={`${dashboardStats.activeStations}/${dashboardStats.totalStations}`}
          subtitle={`${dashboardStats.alertStations} with alerts`}
          icon="🏛️"
          color="green"
        />
        <StatsCard
          title="Voter Turnout"
          value={`${dashboardStats.turnoutPercentage}%`}
          subtitle={`${dashboardStats.totalVotesCast.toLocaleString()} of ${dashboardStats.totalVotersRegistered.toLocaleString()}`}
          icon="📊"
          trend={{ value: 12, label: 'vs last hour' }}
          color="blue"
        />
        <StatsCard
          title="Active Incidents"
          value={activeIncidents}
          subtitle={`${dashboardStats.criticalIncidents} critical`}
          icon="⚠️"
          color="red"
        />
        <StatsCard
          title="Field Agents"
          value={`${dashboardStats.activeAgents}/${dashboardStats.totalAgents}`}
          subtitle={`${dashboardStats.reportsSubmitted} reports submitted`}
          icon="👥"
          color="purple"
        />
      </div>

      <div className="mb-6">
        <MapView />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TurnoutChart />
        <IncidentFeed />
      </div>
    </div>
  );
}
