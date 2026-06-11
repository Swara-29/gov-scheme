const stats = {
  totalSearches: 0,
  schemeViews: {},
  applications: [],
  pendingUsers: [],
};

export function incrementSearch(schemeNames = []) {
  stats.totalSearches++;
  schemeNames.forEach((name) => {
    stats.schemeViews[name] = (stats.schemeViews[name] || 0) + 1;
  });
}

export function getPopularScheme() {
  const entries = Object.entries(stats.schemeViews);
  if (entries.length === 0) return "PM Kisan Samman Nidhi";
  return entries.sort((a, b) => b[1] - a[1])[0][0];
}

export function getStats() {
  return {
    totalSearches: stats.totalSearches,
    totalApplications: stats.applications.length,
    popularScheme: getPopularScheme(),
    applicationsByStatus: {
      pending: stats.applications.filter((a) => a.status === "pending").length,
      approved: stats.applications.filter((a) => a.status === "approved").length,
      rejected: stats.applications.filter((a) => a.status === "rejected").length,
    },
  };
}

export function addApplication(app) {
  const entry = {
    id: `app-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    status: "pending",
    createdAt: new Date().toISOString(),
    ...app,
  };
  stats.applications.unshift(entry);
  return entry;
}

export function getApplications(userId) {
  if (userId) return stats.applications.filter((a) => a.userId === userId);
  return stats.applications;
}

export function updateApplicationStatus(id, status) {
  const app = stats.applications.find((a) => a.id === id);
  if (app) {
    app.status = status;
    app.updatedAt = new Date().toISOString();
  }
  return app;
}

export function getPendingUsers() {
  return stats.pendingUsers;
}

export function addPendingUser(user) {
  stats.pendingUsers.push(user);
}

export function removePendingUser(id) {
  stats.pendingUsers = stats.pendingUsers.filter((u) => u.id !== id);
}
