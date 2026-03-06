export const condColor = c => ({
  Good: '#2ECC71', Moderate: '#F0C040', Critical: '#E8341A'
}[c] || '#606B80');

export const sevColor = s => ({
  Critical: '#E8341A', High: '#F5A623', Medium: '#F0C040', Low: '#2ECC71'
}[s] || '#606B80');

export const statusColor = s => ({
  Open: '#E8341A', 'In Progress': '#F5A623', Resolved: '#2ECC71'
}[s] || '#606B80');

export const healthScore = (assets) => {
  if (!assets.length) return 0;
  const m = { Good: 100, Moderate: 60, Critical: 20 };
  return Math.round(assets.reduce((s, a) => s + (m[a.condition] || 0), 0) / assets.length);
};

export const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-GB') : '—';
