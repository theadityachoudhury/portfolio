import prisma from '@/lib/prisma';
import { FolderOpen, Briefcase, GraduationCap, Award, TrendingUp, Eye, Calendar } from 'lucide-react';

export default async function AdminHome() {
  const [projectCount, experienceCount, educationCount, certificationCount, techCategories] = await Promise.all([
    prisma.project.count(),
    prisma.experience.count(),
    prisma.education.count(),
    prisma.certification.count(),
    prisma.techCategory.findMany()
  ]);

  const publishedProjects = await prisma.project.count({ where: { published: true } });
  const totalSkills = techCategories.reduce((sum, category) => sum + category.skills.length, 0);

  const stats = [
    { 
      label: 'Projects', 
      value: projectCount, 
      icon: FolderOpen, 
      change: '+2', 
      color: 'from-blue-500 to-cyan-500',
      published: publishedProjects 
    },
    { 
      label: 'Experience', 
      value: experienceCount, 
      icon: Briefcase, 
      change: '+1', 
      color: 'from-green-500 to-emerald-500' 
    },
    { 
      label: 'Education', 
      value: educationCount, 
      icon: GraduationCap, 
      change: '0', 
      color: 'from-purple-500 to-violet-500' 
    },
    { 
      label: 'Certifications', 
      value: certificationCount, 
      icon: Award, 
      change: '+3', 
      color: 'from-yellow-500 to-orange-500' 
    }
  ];

  const quickActions = [
    { label: 'Add New Project', href: '/admin/projects/new', icon: FolderOpen },
    { label: 'Update Profile', href: '/admin/profile', icon: Eye },
    { label: 'View Portfolio', href: '/', icon: TrendingUp }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl lg:text-4xl font-bold gradient-text-primary">
          Dashboard Overview
        </h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          Welcome back! Here's what's happening with your portfolio.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <StatCard 
              key={stat.label}
              label={stat.label}
              value={stat.value}
              icon={Icon}
              change={stat.change}
              color={stat.color}
              published={stat.published}
            />
          );
        })}
      </div>

      {/* Additional Info Cards */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <div className="lg:col-span-2 card p-8">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            Quick Actions
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <a
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-3 p-4 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/30 border border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-500 transition-all duration-300 group"
                >
                  <Icon className="w-5 h-5 text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" />
                  <span className="font-medium text-sm">{action.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* System Info */}
        <div className="card p-8">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            System Info
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Total Skills</span>
              <span className="font-semibold">{totalSkills}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Published Projects</span>
              <span className="font-semibold">{publishedProjects}/{projectCount}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600 dark:text-gray-400">Last Updated</span>
              <span className="font-semibold text-xs">Today</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer note */}
      <div className="text-center py-8">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          💡 Need help? Check out the documentation or contact support.
        </p>
      </div>
    </div>
  );
}

function StatCard({ 
  label, 
  value, 
  icon: Icon, 
  change, 
  color,
  published
}: { 
  label: string; 
  value: number; 
  icon: any; 
  change: string; 
  color: string;
  published?: number;
}) {
  const isPositive = change.startsWith('+');
  const isNeutral = change === '0';

  return (
    <div className="card p-6 group hover:scale-105 transition-all duration-300">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
          isPositive ? 'bg-green-500/20 text-green-400' : 
          isNeutral ? 'bg-gray-500/20 text-gray-400' : 
          'bg-red-500/20 text-red-400'
        }`}>
          <TrendingUp className={`w-3 h-3 ${!isPositive && !isNeutral ? 'rotate-180' : ''}`} />
          {change}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{label}</p>
        <div className="flex items-baseline gap-2">
          <p className="text-3xl font-bold">{value}</p>
          {published !== undefined && (
            <p className="text-sm text-gray-600 dark:text-gray-400">
              ({published} published)
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
