import React, { useState, useEffect } from 'react';
import { Package, Search, Users as UsersIcon, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [dashboardStats, setDashboardStats] = useState({
    lost: 0,
    found: 0,
    users: 2,
    pendingClaims: 0
  });
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    // Calculate real stats from our local storage "database"
    const items = JSON.parse(localStorage.getItem('app_items') || '[]');
    const claims = JSON.parse(localStorage.getItem('app_claims') || '[]');
    
    const lostCount = items.filter(i => i.type === 'lost').length;
    const foundCount = items.filter(i => i.type === 'found').length;
    const pendingCount = claims.filter(c => c.status === 'pending').length;

    setDashboardStats({
      lost: lostCount,
      found: foundCount,
      users: 2, // Without a real DB, we assume the 2 mock users
      pendingClaims: pendingCount
    });

    // Generate Recent Activity
    let activityList = [];
    
    items.forEach(item => {
      // Handle both Date.now() ids and our mock 1,2,3,4 ids
      const timestamp = item.id < 10000 ? new Date(item.date).getTime() : item.id;
      activityList.push({
        id: `item-${item.id}`,
        timestamp: timestamp,
        text: `New Item ${item.type === 'found' ? 'Found' : 'Lost'}: ${item.title}`,
        color: item.type === 'found' ? 'bg-green-500' : 'bg-red-500',
        timeAgo: item.id < 10000 ? `${item.date}` : 'Just recently'
      });
    });

    claims.forEach(claim => {
      activityList.push({
        id: `claim-${claim.id}`,
        timestamp: claim.id,
        text: `Claim Request: ${claim.itemTitle} by ${claim.studentName}`,
        color: 'bg-orange-500',
        timeAgo: 'Just recently'
      });
    });

    // Sort descending by timestamp
    activityList.sort((a, b) => b.timestamp - a.timestamp);
    
    // Add default user reg so it's not totally empty if you delete everything
    if (activityList.length < 3) {
      activityList.push({
        id: 'user-mock',
        timestamp: Date.now() - 86400000, // 1 day ago
        text: 'New User Registered: student@college.edu',
        color: 'bg-blue-500',
        timeAgo: '1 day ago'
      });
    }

    setActivities(activityList.slice(0, 5)); // Show top 5
  }, []);

  const stats = [
    { title: 'Total Lost Items', value: dashboardStats.lost, icon: Package, color: 'bg-red-100 text-red-600' },
    { title: 'Total Found Items', value: dashboardStats.found, icon: Search, color: 'bg-green-100 text-green-600' },
    { title: 'Registered Users', value: dashboardStats.users, icon: UsersIcon, color: 'bg-blue-100 text-blue-600' },
    { title: 'Pending Claims', value: dashboardStats.pendingClaims, icon: AlertCircle, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy">Admin Dashboard</h1>
        <p className="text-slate-blue mt-1">Overview of the Lost & Found platform.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex items-center">
            <div className={`p-4 rounded-lg ${stat.color} mr-4`}>
              <stat.icon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.title}</p>
              <p className="text-2xl font-bold text-navy">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-navy mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link to="/admin/items" className="block w-full text-center py-3 px-4 border border-slate-300 rounded-lg text-sm font-medium text-navy hover:bg-slate-50 transition-colors">
              Manage All Items
            </Link>
            <Link to="/admin/claims" className="block w-full text-center py-3 px-4 bg-navy text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm">
              Review Pending Claims
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold text-navy mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {activities.length > 0 ? (
              activities.map((activity) => (
                <div key={activity.id} className="flex items-start">
                  <div className={`h-2 w-2 mt-2 rounded-full ${activity.color} mr-3 flex-shrink-0`}></div>
                  <div>
                    <p className="text-sm font-medium text-navy">{activity.text}</p>
                    <p className="text-xs text-slate-500">{activity.timeAgo}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-slate-500">No recent activity.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
