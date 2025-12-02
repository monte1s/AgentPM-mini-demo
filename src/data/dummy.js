export const clients = [
  {
    id: 1,
    name: "John Miller",
    jobName: "Kitchen Remodel",
    status: "2 new messages",
    badge: "New",
  },
  {
    id: 2,
    name: "Sarah Home",
    jobName: "Basement Finishing",
    status: "Awaiting estimate",
    badge: "Awaiting",
  },
  {
    id: 3,
    name: "Adam Construction",
    jobName: "Office Build-out",
    status: "Follow-up overdue",
    badge: "Overdue",
  },
];

export const jobs = [
  {
    id: 201,
    name: "Bathroom Remodel - Miller",
    client: "John Miller",
    status: "In Progress",
    nextStep: "Send daily update",
    lastUpdate: "Today, 9:30 AM",
  },
  {
    id: 202,
    name: "Roof Replacement - Alvarez",
    client: "Maria Alvarez",
    status: "Scheduled",
    nextStep: "Confirm start date",
    lastUpdate: "Yesterday, 4:10 PM",
  },
  {
    id: 203,
    name: "Landscape Refresh - Home",
    client: "Sarah Home",
    status: "Estimate Sent",
    nextStep: "Follow up on estimate",
    lastUpdate: "2 days ago",
  },
];

export const dashboardStats = [
  { label: "Jobs in progress", value: 5, trend: "+2 vs. last week" },
  { label: "Messages pending", value: 4, trend: "Clients awaiting reply" },
  { label: "Upcoming appointments", value: 3, trend: "Today & tomorrow" },
  { label: "Overdue tasks", value: 2, trend: "Needs attention" },
];

export const aiSuggestions = [
  {
    id: 1,
    title: "4 clients are waiting for an update",
    description:
      "Send a quick progress update to John, Sarah, Adam, and Maria to keep them confident in the schedule.",
  },
  {
    id: 2,
    title: "Job #203 is behind schedule",
    description:
      "You planned to start the landscape refresh yesterday. Consider sending a short delay explanation.",
  },
  {
    id: 3,
    title: "Invoice missing for Job #201",
    description:
      "The bathroom remodel is 80% complete, but no draft invoice exists yet. Create one before final walkthrough.",
  },
];

export const messages = [
  {
    id: 1,
    from: "John Miller",
    direction: "client",
    content: "Hey, just checking in on tile delivery for the bathroom.",
    timestamp: "Today, 9:18 AM",
  },
  {
    id: 2,
    from: "You",
    direction: "contractor",
    content: "Tiles arrived this morning, we start install after lunch.",
    timestamp: "Today, 9:24 AM",
  },
  {
    id: 3,
    from: "AgentPM AI",
    direction: "ai",
    content:
      "Drafted an update: “Hi John, quick heads up that tile is on-site and we’re starting install this afternoon. I’ll send photos once the first wall is done.”",
    timestamp: "Today, 9:26 AM",
  },
];

export const timelineEvents = [
  {
    id: 1,
    label: "Estimate Sent",
    date: "Jan 4, 2025",
    status: "complete",
    description: "Estimate emailed to client with scope and payment schedule.",
  },
  {
    id: 2,
    label: "Materials Ordered",
    date: "Jan 8, 2025",
    status: "complete",
    description: "Tile, fixtures, and plumbing rough-in materials ordered.",
  },
  {
    id: 3,
    label: "Work Scheduled",
    date: "Jan 12, 2025",
    status: "complete",
    description: "Crew scheduled for 3 consecutive work days.",
  },
  {
    id: 4,
    label: "In Progress",
    date: "Jan 15, 2025",
    status: "active",
    description: "Demolition complete, rough plumbing underway.",
  },
  {
    id: 5,
    label: "Completed",
    date: "Jan 22, 2025",
    status: "pending",
    description: "Final walkthrough and punch list.",
  },
];


