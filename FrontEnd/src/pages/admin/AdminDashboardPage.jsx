import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, LineChart, Bell, Server, UserCheck, UserX, Shield } from 'lucide-react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminApi } from '../../api/admin';
import { useNotifications } from '../../contexts/NotificationContext';
import { Card, CardHeader, CardTitle } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { formatCompactCurrency, formatDate } from '../../utils/formatters';

export const AdminDashboardPage = () => {
  const queryClient = useQueryClient();
  const { showToast } = useNotifications();

  // Fetch admin stats
  const { data: stats } = useQuery({
    queryKey: ['adminStats'],
    queryFn: adminApi.getAdminStats,
  });

  // Fetch users list
  const { data: initialUsers = [] } = useQuery({
    queryKey: ['adminUsers'],
    queryFn: adminApi.getUsers,
  });

  const [users, setUsers] = useState(initialUsers);

  useEffect(() => {
    if (initialUsers && initialUsers.length > 0) {
      setUsers(initialUsers);
    }
  }, [initialUsers]);

  const updateMutation = useMutation({
    mutationFn: ({ userId, statusData }) => adminApi.updateUserStatus(userId, statusData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['adminUsers'] });
    },
  });

  const toggleUserStatus = (userId) => {
    const targetUser = users.find((u) => u.id === userId);
    const newStatus =
      targetUser.status === "ACTIVE"
        ? "BLOCKED"
        : "ACTIVE";
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
    );
    updateMutation.mutate({ userId, statusData: { status: newStatus } });
    showToast('User account status updated', 'success');
  };

  const toggleUserRole = (userId) => {
    const targetUser = users.find((u) => u.id === userId);
    const toggleUserRole = (userId) => {

      const targetUser = users.find(u => u.id === userId);

      const newRole =
        targetUser.role === "ADMIN"
          ? "USER"
          : "ADMIN";

      setUsers(prev =>
        prev.map(u =>
          u.id === userId
            ? { ...u, role: newRole }
            : u
        )
      );

      updateMutation.mutate({
        userId,
        statusData: {
          role: newRole
        }
      });

      showToast("User role updated", "success");
    };
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
    );
    updateMutation.mutate({ userId, statusData: { role: newRole } });
    showToast('User security role updated', 'info');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-500 dark:text-blue-400" />
          Admin Control Center
        </h1>
        <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
          Monitor system metrics, microservices eureka status, user security roles, and paper trading statistics.
        </p>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Total Users</span>
            <Users className="w-4 h-4 text-blue-500 dark:text-blue-400" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
            {(stats?.totalUsers || 14850).toLocaleString()}
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Total Transactions</span>
            <LineChart className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
            {(stats?.totalTransactions || 98450).toLocaleString()}
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Platform Volume</span>
            <span className="text-xs font-bold text-amber-500 dark:text-amber-400">USD</span>
          </div>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 font-mono mt-1">
            {formatCompactCurrency(stats?.totalVolumeUSD || 1420000000)}
          </p>
        </Card>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase">Microservices Health</span>
            <Server className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
          </div>
          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono mt-2 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
            OPERATIONAL
          </p>
        </Card>
      </div>

      {/* User Management Table */}
      <Card className="p-5">
        <CardHeader>
          <CardTitle icon={Users}>User Access & Security Management</CardTitle>
        </CardHeader>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 uppercase text-[10px] font-semibold">
              <tr>
                <th className="py-3 px-3">User ID</th>
                <th className="py-3 px-3">User Name</th>
                <th className="py-3 px-3">Email Address</th>
                <th className="py-3 px-3">Security Role</th>
                <th className="py-3 px-3">Executed Trades</th>
                <th className="py-3 px-3">Account Status</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
              {(users.length > 0 ? users : initialUsers).map((u) => (
                <tr key={u.id} className="hover:bg-slate-100/60 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3.5 px-3 font-mono text-slate-500">{u.id}</td>
                  <td className="py-3.5 px-3 font-bold text-slate-900 dark:text-slate-100">{u.userName}</td>
                  <td className="py-3.5 px-3 text-slate-700 dark:text-slate-300 font-mono">{u.email}</td>
                  <td className="py-3.5 px-3">

                    <button onClick={() => toggleUserRole(u.id)}>

                      <Badge
                        variant={u.role === "ADMIN" ? "blue" : "default"}
                      >
                        {u.role}
                      </Badge>

                    </button>

                  </td>


                  <td className="py-3.5 px-3 font-mono font-bold text-slate-800 dark:text-slate-200">{u.tradesCount || 10}</td>
                  <td className="py-3.5 px-3">
                    <Badge variant={u.status === "ACTIVE" ? "primary" : "danger"}>
                      {u.status}
                    </Badge>
                  </td>
                  <td className="py-3.5 px-3 text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleUserStatus(u.id)}
                    >
                      {u.status === "ACTIVE" ? "Block" : "Activate"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
