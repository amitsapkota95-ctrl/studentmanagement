import { 
  Users, 
  Calendar, 
  BookOpen, 
  ClipboardCheck, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut,
  LayoutDashboard,
  GraduationCap,
  CreditCard,
  FileText
} from "lucide-react";
import { motion } from "motion/react";
import { UserRole } from "../../types";

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'teacher', 'student', 'parent'] },
  { id: 'sis', label: 'Student Info', icon: Users, roles: ['admin', 'teacher'] },
  { id: 'attendance', label: 'Attendance', icon: ClipboardCheck, roles: ['admin', 'teacher', 'student', 'parent'] },
  { id: 'academics', label: 'Academics', icon: GraduationCap, roles: ['admin', 'teacher', 'student', 'parent'] },
  { id: 'timetable', label: 'Timetable', icon: Calendar, roles: ['admin', 'teacher', 'student', 'parent'] },
  { id: 'fees', label: 'Fees', icon: CreditCard, roles: ['admin', 'parent'] },
  { id: 'communication', label: 'Communication', icon: MessageSquare, roles: ['admin', 'teacher', 'student', 'parent'] },
  { id: 'reports', label: 'Reports', icon: FileText, roles: ['admin', 'teacher'] },
  { id: 'settings', label: 'Settings', icon: Settings, roles: ['admin', 'teacher', 'student', 'parent'] },
];

export default function Sidebar({ role, activeTab, setActiveTab }: SidebarProps) {
  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen flex flex-col border-r border-slate-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
          <GraduationCap className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">EduPulse ERP</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto scrollbar-hide">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeTab === item.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}`} />
            <span className="font-medium">{item.label}</span>
            {activeTab === item.id && (
              <motion.div 
                layoutId="active-pill"
                className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-500 transition-all duration-200">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
