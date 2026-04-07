import { 
  Users, 
  GraduationCap, 
  ClipboardCheck, 
  TrendingUp, 
  Calendar, 
  MessageSquare, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock
} from "lucide-react";
import { motion } from "motion/react";
import { UserRole } from "../../types";

interface DashboardProps {
  role: UserRole;
}

const stats = [
  { label: 'Total Students', value: '5,240', icon: Users, change: '+12%', trend: 'up', color: 'bg-blue-500' },
  { label: 'Total Teachers', value: '184', icon: GraduationCap, change: '+4%', trend: 'up', color: 'bg-indigo-500' },
  { label: 'Avg. Attendance', value: '94.2%', icon: ClipboardCheck, change: '-2%', trend: 'down', color: 'bg-emerald-500' },
  { label: 'Academic Perf.', value: '82.5%', icon: TrendingUp, change: '+5%', trend: 'up', color: 'bg-amber-500' },
];

const recentActivities = [
  { id: 1, type: 'attendance', message: 'Attendance marked for Class 10-A', time: '10 mins ago', icon: ClipboardCheck, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 2, type: 'exam', message: 'New Exam scheduled: Mathematics Mid-term', time: '1 hour ago', icon: Calendar, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 3, type: 'announcement', message: 'Annual Sports Day announcement published', time: '3 hours ago', icon: MessageSquare, color: 'text-indigo-500', bg: 'bg-indigo-50' },
  { id: 4, type: 'admission', message: 'New student admission: Rahul Sharma (Grade 8)', time: '5 hours ago', icon: Users, color: 'text-amber-500', bg: 'bg-amber-50' },
];

export default function Dashboard({ role }: DashboardProps) {
  return (
    <div className="space-y-8 p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, Admin</h1>
        <p className="text-slate-500 font-medium">Here's what's happening in EduPulse today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.color} bg-opacity-10`}>
                <stat.icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                stat.trend === 'up' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              }`}>
                {stat.trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </div>
            </div>
            <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
            <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area (Placeholder) */}
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-slate-900">Attendance Overview</h3>
            <select className="text-sm border-slate-200 rounded-lg bg-slate-50 px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500/20">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-64 flex items-end justify-between gap-4">
            {[65, 45, 75, 55, 85, 95, 70].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-3">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="w-full bg-indigo-500 rounded-t-lg opacity-80 hover:opacity-100 transition-opacity cursor-pointer relative group"
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                    {height}%
                  </div>
                </motion.div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h3>
          <div className="space-y-6">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl ${activity.bg} flex items-center justify-center flex-shrink-0`}>
                  <activity.icon className={`w-5 h-5 ${activity.color}`} />
                </div>
                <div className="flex flex-col">
                  <p className="text-sm font-semibold text-slate-800 leading-tight mb-1">{activity.message}</p>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-sm font-bold text-indigo-600 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-colors">
            View All Activity
          </button>
        </div>
      </div>
    </div>
  );
}
