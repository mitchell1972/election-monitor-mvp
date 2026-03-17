export interface PollingStation {
  id: string;
  name: string;
  county: string;
  constituency: string;
  ward: string;
  lat: number;
  lng: number;
  status: 'active' | 'inactive' | 'alert' | 'closed';
  registeredVoters: number;
  votesRecorded: number;
  agentsAssigned: string[];
  lastUpdate: string;
}

export interface Agent {
  id: string;
  name: string;
  role: 'polling_agent' | 'supervisor' | 'security' | 'admin';
  phone: string;
  stationId: string;
  stationName: string;
  status: 'active' | 'offline' | 'break' | 'alert';
  checkedIn: boolean;
  checkInTime: string | null;
  lastActivity: string;
  photoUrl: string;
}

export interface Incident {
  id: string;
  stationId: string;
  stationName: string;
  reportedBy: string;
  reporterRole: string;
  type: 'violence' | 'irregularity' | 'equipment' | 'delay' | 'intimidation' | 'other';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  description: string;
  status: 'reported' | 'investigating' | 'resolved' | 'escalated';
  timestamp: string;
  media: { type: 'photo' | 'video'; url: string }[];
  escalatedTo?: string;
}

export interface Report {
  id: string;
  stationId: string;
  stationName: string;
  type: 'opening' | 'progress' | 'incident' | 'closing';
  submittedBy: string;
  timestamp: string;
  data: Record<string, string | number>;
  notes: string;
}

export const pollingStations: PollingStation[] = [
  {
    id: 'PS-001', name: 'Uhuru Gardens Primary School', county: 'Nairobi',
    constituency: 'Langata', ward: 'Mugumo-ini', lat: -1.3177, lng: 36.8253,
    status: 'active', registeredVoters: 1250, votesRecorded: 834,
    agentsAssigned: ['AGT-001', 'AGT-002'], lastUpdate: '2024-08-09T14:30:00Z'
  },
  {
    id: 'PS-002', name: 'Moi Avenue Primary School', county: 'Nairobi',
    constituency: 'Starehe', ward: 'Ngara', lat: -1.2834, lng: 36.8235,
    status: 'alert', registeredVoters: 980, votesRecorded: 412,
    agentsAssigned: ['AGT-003', 'AGT-004'], lastUpdate: '2024-08-09T13:45:00Z'
  },
  {
    id: 'PS-003', name: 'Kisumu Boys High School', county: 'Kisumu',
    constituency: 'Kisumu Central', ward: 'Kondele', lat: -0.0917, lng: 34.7680,
    status: 'active', registeredVoters: 1580, votesRecorded: 1102,
    agentsAssigned: ['AGT-005', 'AGT-006'], lastUpdate: '2024-08-09T14:15:00Z'
  },
  {
    id: 'PS-004', name: 'Mombasa Academy', county: 'Mombasa',
    constituency: 'Mvita', ward: 'Mji wa Kale', lat: -4.0435, lng: 39.6682,
    status: 'active', registeredVoters: 890, votesRecorded: 623,
    agentsAssigned: ['AGT-007'], lastUpdate: '2024-08-09T14:20:00Z'
  },
  {
    id: 'PS-005', name: 'Nakuru High School', county: 'Nakuru',
    constituency: 'Nakuru Town East', ward: 'Biashara', lat: -0.2833, lng: 36.0667,
    status: 'closed', registeredVoters: 1100, votesRecorded: 1098,
    agentsAssigned: ['AGT-008', 'AGT-009'], lastUpdate: '2024-08-09T16:00:00Z'
  },
  {
    id: 'PS-006', name: 'Eldoret Polytechnic Hall', county: 'Uasin Gishu',
    constituency: 'Ainabkoi', ward: 'Kapsoya', lat: 0.5143, lng: 35.2698,
    status: 'active', registeredVoters: 1340, votesRecorded: 890,
    agentsAssigned: ['AGT-010', 'AGT-011'], lastUpdate: '2024-08-09T14:10:00Z'
  },
  {
    id: 'PS-007', name: 'Thika Stadium Grounds', county: 'Kiambu',
    constituency: 'Thika Town', ward: 'Kamenu', lat: -1.0396, lng: 37.0900,
    status: 'alert', registeredVoters: 760, votesRecorded: 210,
    agentsAssigned: ['AGT-012'], lastUpdate: '2024-08-09T12:30:00Z'
  },
  {
    id: 'PS-008', name: 'Nyeri Teachers College', county: 'Nyeri',
    constituency: 'Nyeri Town', ward: 'Rware', lat: -0.4167, lng: 36.9500,
    status: 'active', registeredVoters: 920, votesRecorded: 710,
    agentsAssigned: ['AGT-013', 'AGT-014'], lastUpdate: '2024-08-09T14:25:00Z'
  },
];

export const agents: Agent[] = [
  { id: 'AGT-001', name: 'James Omondi', role: 'polling_agent', phone: '+254712345678', stationId: 'PS-001', stationName: 'Uhuru Gardens Primary School', status: 'active', checkedIn: true, checkInTime: '2024-08-09T06:00:00Z', lastActivity: '2024-08-09T14:30:00Z', photoUrl: '' },
  { id: 'AGT-002', name: 'Grace Wanjiku', role: 'supervisor', phone: '+254723456789', stationId: 'PS-001', stationName: 'Uhuru Gardens Primary School', status: 'active', checkedIn: true, checkInTime: '2024-08-09T05:45:00Z', lastActivity: '2024-08-09T14:28:00Z', photoUrl: '' },
  { id: 'AGT-003', name: 'Peter Kamau', role: 'polling_agent', phone: '+254734567890', stationId: 'PS-002', stationName: 'Moi Avenue Primary School', status: 'alert', checkedIn: true, checkInTime: '2024-08-09T06:10:00Z', lastActivity: '2024-08-09T13:45:00Z', photoUrl: '' },
  { id: 'AGT-004', name: 'Faith Achieng', role: 'security', phone: '+254745678901', stationId: 'PS-002', stationName: 'Moi Avenue Primary School', status: 'active', checkedIn: true, checkInTime: '2024-08-09T06:05:00Z', lastActivity: '2024-08-09T14:00:00Z', photoUrl: '' },
  { id: 'AGT-005', name: 'Daniel Ochieng', role: 'polling_agent', phone: '+254756789012', stationId: 'PS-003', stationName: 'Kisumu Boys High School', status: 'active', checkedIn: true, checkInTime: '2024-08-09T05:50:00Z', lastActivity: '2024-08-09T14:15:00Z', photoUrl: '' },
  { id: 'AGT-006', name: 'Mary Atieno', role: 'supervisor', phone: '+254767890123', stationId: 'PS-003', stationName: 'Kisumu Boys High School', status: 'active', checkedIn: true, checkInTime: '2024-08-09T05:55:00Z', lastActivity: '2024-08-09T14:10:00Z', photoUrl: '' },
  { id: 'AGT-007', name: 'Hassan Ali', role: 'polling_agent', phone: '+254778901234', stationId: 'PS-004', stationName: 'Mombasa Academy', status: 'active', checkedIn: true, checkInTime: '2024-08-09T06:15:00Z', lastActivity: '2024-08-09T14:20:00Z', photoUrl: '' },
  { id: 'AGT-008', name: 'Esther Njeri', role: 'polling_agent', phone: '+254789012345', stationId: 'PS-005', stationName: 'Nakuru High School', status: 'offline', checkedIn: false, checkInTime: '2024-08-09T06:00:00Z', lastActivity: '2024-08-09T16:00:00Z', photoUrl: '' },
  { id: 'AGT-009', name: 'John Kipchoge', role: 'supervisor', phone: '+254790123456', stationId: 'PS-005', stationName: 'Nakuru High School', status: 'offline', checkedIn: false, checkInTime: '2024-08-09T05:45:00Z', lastActivity: '2024-08-09T16:00:00Z', photoUrl: '' },
  { id: 'AGT-010', name: 'Amina Mohamed', role: 'polling_agent', phone: '+254701234567', stationId: 'PS-006', stationName: 'Eldoret Polytechnic Hall', status: 'active', checkedIn: true, checkInTime: '2024-08-09T06:00:00Z', lastActivity: '2024-08-09T14:10:00Z', photoUrl: '' },
  { id: 'AGT-011', name: 'Robert Kipruto', role: 'security', phone: '+254712345679', stationId: 'PS-006', stationName: 'Eldoret Polytechnic Hall', status: 'active', checkedIn: true, checkInTime: '2024-08-09T06:20:00Z', lastActivity: '2024-08-09T14:05:00Z', photoUrl: '' },
  { id: 'AGT-012', name: 'Lucy Waithera', role: 'polling_agent', phone: '+254723456780', stationId: 'PS-007', stationName: 'Thika Stadium Grounds', status: 'break', checkedIn: true, checkInTime: '2024-08-09T06:30:00Z', lastActivity: '2024-08-09T12:30:00Z', photoUrl: '' },
  { id: 'AGT-013', name: 'Samuel Mwangi', role: 'polling_agent', phone: '+254734567891', stationId: 'PS-008', stationName: 'Nyeri Teachers College', status: 'active', checkedIn: true, checkInTime: '2024-08-09T06:00:00Z', lastActivity: '2024-08-09T14:25:00Z', photoUrl: '' },
  { id: 'AGT-014', name: 'Catherine Mumbi', role: 'supervisor', phone: '+254745678902', stationId: 'PS-008', stationName: 'Nyeri Teachers College', status: 'active', checkedIn: true, checkInTime: '2024-08-09T05:50:00Z', lastActivity: '2024-08-09T14:20:00Z', photoUrl: '' },
];

export const incidents: Incident[] = [
  {
    id: 'INC-001', stationId: 'PS-002', stationName: 'Moi Avenue Primary School',
    reportedBy: 'Peter Kamau', reporterRole: 'Polling Agent',
    type: 'irregularity', severity: 'high',
    title: 'Ballot stuffing attempt detected',
    description: 'Observed an individual attempting to insert multiple ballot papers. The individual was apprehended by security and the extra ballots were confiscated. Evidence photos attached.',
    status: 'investigating', timestamp: '2024-08-09T13:45:00Z',
    media: [{ type: 'photo', url: '/evidence-1.jpg' }],
    escalatedTo: 'County Returning Officer'
  },
  {
    id: 'INC-002', stationId: 'PS-007', stationName: 'Thika Stadium Grounds',
    reportedBy: 'Lucy Waithera', reporterRole: 'Polling Agent',
    type: 'equipment', severity: 'medium',
    title: 'KIEMS kit malfunction',
    description: 'The biometric voter identification device stopped working at 12:15 PM. Manual verification being used as fallback. Technician requested.',
    status: 'reported', timestamp: '2024-08-09T12:30:00Z',
    media: []
  },
  {
    id: 'INC-003', stationId: 'PS-002', stationName: 'Moi Avenue Primary School',
    reportedBy: 'Faith Achieng', reporterRole: 'Security Agent',
    type: 'intimidation', severity: 'critical',
    title: 'Voter intimidation outside polling station',
    description: 'Group of unidentified individuals spotted outside the polling station attempting to influence voters. Police have been notified and are en route.',
    status: 'escalated', timestamp: '2024-08-09T11:20:00Z',
    media: [{ type: 'photo', url: '/evidence-2.jpg' }, { type: 'video', url: '/evidence-3.mp4' }],
    escalatedTo: 'Regional Security Coordinator'
  },
  {
    id: 'INC-004', stationId: 'PS-004', stationName: 'Mombasa Academy',
    reportedBy: 'Hassan Ali', reporterRole: 'Polling Agent',
    type: 'delay', severity: 'low',
    title: 'Late opening due to materials delay',
    description: 'Polling station opened 45 minutes late due to delayed delivery of polling materials. All materials now received and voting is proceeding normally.',
    status: 'resolved', timestamp: '2024-08-09T06:45:00Z',
    media: []
  },
  {
    id: 'INC-005', stationId: 'PS-006', stationName: 'Eldoret Polytechnic Hall',
    reportedBy: 'Amina Mohamed', reporterRole: 'Polling Agent',
    type: 'other', severity: 'low',
    title: 'Long queues causing voter fatigue',
    description: 'Extremely long queues reported. Estimated wait time exceeds 3 hours. Additional polling clerks requested to speed up the process.',
    status: 'investigating', timestamp: '2024-08-09T10:00:00Z',
    media: [{ type: 'photo', url: '/evidence-4.jpg' }]
  },
];

export const reports: Report[] = [
  { id: 'RPT-001', stationId: 'PS-001', stationName: 'Uhuru Gardens Primary School', type: 'opening', submittedBy: 'Grace Wanjiku', timestamp: '2024-08-09T06:05:00Z', data: { materialsReceived: 'Yes', sealsIntact: 'Yes', agentsPresent: 2, observersPresent: 3 }, notes: 'All materials accounted for. Station opened on time.' },
  { id: 'RPT-002', stationId: 'PS-001', stationName: 'Uhuru Gardens Primary School', type: 'progress', submittedBy: 'James Omondi', timestamp: '2024-08-09T12:00:00Z', data: { votersTurnout: 520, incidentsReported: 0, queueLength: 'Moderate' }, notes: 'Voting proceeding smoothly. No incidents to report.' },
  { id: 'RPT-003', stationId: 'PS-003', stationName: 'Kisumu Boys High School', type: 'opening', submittedBy: 'Mary Atieno', timestamp: '2024-08-09T06:00:00Z', data: { materialsReceived: 'Yes', sealsIntact: 'Yes', agentsPresent: 2, observersPresent: 5 }, notes: 'High turnout expected. Extra queue marshals deployed.' },
  { id: 'RPT-004', stationId: 'PS-005', stationName: 'Nakuru High School', type: 'closing', submittedBy: 'John Kipchoge', timestamp: '2024-08-09T16:00:00Z', data: { totalVotes: 1098, ballotsIssued: 1100, spoiltBallots: 2, unusedBallots: 0 }, notes: 'Voting concluded. All ballots accounted for. Results sealed and ready for transport.' },
  { id: 'RPT-005', stationId: 'PS-002', stationName: 'Moi Avenue Primary School', type: 'progress', submittedBy: 'Peter Kamau', timestamp: '2024-08-09T12:00:00Z', data: { votersTurnout: 310, incidentsReported: 2, queueLength: 'Long' }, notes: 'Two incidents reported. Situation being monitored closely.' },
  { id: 'RPT-006', stationId: 'PS-006', stationName: 'Eldoret Polytechnic Hall', type: 'progress', submittedBy: 'Amina Mohamed', timestamp: '2024-08-09T14:00:00Z', data: { votersTurnout: 890, incidentsReported: 1, queueLength: 'Very Long' }, notes: 'Long queues persist. Additional support requested.' },
];

export const dashboardStats = {
  totalStations: 8,
  activeStations: 5,
  alertStations: 2,
  closedStations: 1,
  totalAgents: 14,
  activeAgents: 10,
  totalIncidents: 5,
  criticalIncidents: 1,
  totalVotersRegistered: 8820,
  totalVotesCast: 5879,
  turnoutPercentage: 66.7,
  reportsSubmitted: 6,
};
