import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { Users, FolderKanban, TrendingUp, CheckSquare, ArrowRight, DollarSign, Clock, AlertCircle } from 'lucide-react';

type Stats = {
  leadCount: number;
  clientCount: number;
  projectCount: number;
  dealCount: number;
  totalPipeline: number;
  wonDeals: number;
  activeProjects: number;
  pendingTasks: number;
};

type RecentLead = {
  id: string;
  name: string;
  email: string;
  service_type: string;
  status: string;
  created_at: string;
};

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({
    leadCount: 0, clientCount: 0, projectCount: 0, dealCount: 0,
    totalPipeline: 0, wonDeals: 0, activeProjects: 0, pendingTasks: 0,
  });
  const [recentLeads, setRecentLeads] = useState<RecentLead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [leads, clients, projects, deals, tasks] = await Promise.all([
        supabase.from('leads').select('*'),
        supabase.from('clients').select('*'),
        supabase.from('projects').select('*'),
        supabase.from('deals').select('*'),
        supabase.from('tasks').select('*'),
      ]);

      const dealData = deals.data ?? [];
      const totalPipeline = dealData
        .filter((d) => d.stage !== 'won' && d.stage !== 'lost')
        .reduce((sum, d) => sum + Number(d.value), 0);
      const wonDeals = dealData.filter((d) => d.stage === 'won');
      const wonValue = wonDeals.reduce((sum, d) => sum + Number(d.value), 0);

      setStats({
        leadCount: leads.data?.length ?? 0,
        clientCount: clients.data?.length ?? 0,
        projectCount: projects.data?.length ?? 0,
        dealCount: dealData.length,
        totalPipeline,
        wonDeals: wonValue,
        activeProjects: (projects.data ?? []).filter((p) => p.status === 'in_progress').length,
        pendingTasks: (tasks.data ?? []).filter((t) => t.status !== 'done').length,
      });

      setRecentLeads(
        (leads.data ?? [])
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 5)
      );
      setLoading(false);
    })();
  }, []);

  const cards = [
    { label: 'Total Leads', value: stats.leadCount, icon: Users, color: 'text-red-500', link: '/admin/leads' },
    { label: 'Active Clients', value: stats.clientCount, icon: Users, color: 'text-red-500', link: '/admin/clients' },
    { label: 'Projects', value: stats.projectCount, icon: FolderKanban, color: 'text-red-500', link: '/admin/projects' },
    { label: 'Pipeline Value', value: `$${stats.totalPipeline.toLocaleString()}`, icon: DollarSign, color: 'text-green-500', link: '/admin/pipeline' },
    { label: 'Won Deals', value: `$${stats.wonDeals.toLocaleString()}`, icon: TrendingUp, color: 'text-green-500', link: '/admin/pipeline' },
    { label: 'Active Projects', value: stats.activeProjects, icon: Clock, color: 'text-yellow-500', link: '/admin/projects' },
    { label: 'Pending Tasks', value: stats.pendingTasks, icon: CheckSquare, color: 'text-yellow-500', link: '/admin/tasks' },
    { label: 'Total Deals', value: stats.dealCount, icon: TrendingUp, color: 'text-red-500', link: '/admin/pipeline' },
  ];

  const statusColors: Record<string, string> = {
    new: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
    contacted: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
    qualified: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
    converted: 'bg-green-600/20 text-green-400 border-green-600/30',
    lost: 'bg-red-600/20 text-red-400 border-red-600/30',
  };

  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((card, i) => (
          <Link
            key={i}
            to={card.link}
            className="card-gradient rounded-xl p-5 group"
          >
            <div className="flex items-center justify-between mb-3">
              <card.icon className={`w-6 h-6 ${card.color}`} />
              <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-red-500 transition-colors" />
            </div>
            <div className="font-display text-2xl text-white mb-1">{card.value}</div>
            <div className="text-xs text-gray-400">{card.label}</div>
          </Link>
        ))}
      </div>

      {/* Recent Leads */}
      <div className="card-gradient rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-lg text-white">Recent Leads</h2>
          <Link to="/admin/leads" className="text-sm text-red-500 hover:text-red-400 flex items-center gap-1">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : recentLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="w-10 h-10 text-gray-600 mb-3" />
            <p className="text-gray-400">No leads yet. New contact form submissions will appear here.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {recentLeads.map((lead) => (
              <div
                key={lead.id}
                className="flex items-center justify-between p-4 rounded-lg bg-black/30 border border-gray-800 hover:border-red-600/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-red-500">
                      {lead.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{lead.name}</div>
                    <div className="text-gray-500 text-xs">{lead.email} · {lead.service_type}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[lead.status] ?? statusColors.new}`}>
                    {lead.status}
                  </span>
                  <span className="text-gray-500 text-xs hidden md:block">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
