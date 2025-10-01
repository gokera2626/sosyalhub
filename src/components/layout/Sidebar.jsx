
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  PenTool, 
  Calendar, 
  FileText, 
  BarChart3, 
  Settings, 
  Menu,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    href: '/dashboard'
  },
  {
    title: 'Hesaplar',
    icon: Users,
    href: '/accounts'
  },
  {
    title: 'Post Oluştur',
    icon: PenTool,
    href: '/create'
  },
  {
    title: 'Takvim',
    icon: Calendar,
    href: '/calendar'
  },
  {
    title: 'Postlar',
    icon: FileText,
    href: '/posts'
  },
  {
    title: 'Analitik',
    icon: BarChart3,
    href: '/analytics'
  },
  {
    title: 'Ayarlar',
    icon: Settings,
    href: '/settings'
  }
];

function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();

  return (
    <>
      {/* Mobile Overlay */}
      {!collapsed && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}
      
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ 
          width: collapsed ? 64 : 256,
          x: collapsed ? -256 : 0
        }}
        transition={{ duration: 0.3 }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full bg-card border-r flex flex-col",
          "md:translate-x-0",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          {!collapsed && (
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">SocialHub</span>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            className="md:hidden"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.href;
              
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={cn(
                      "flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors",
                      "hover:bg-accent hover:text-accent-foreground",
                      isActive && "bg-primary text-primary-foreground",
                      collapsed && "justify-center"
                    )}
                    onClick={() => {
                      // Close sidebar on mobile after navigation
                      if (window.innerWidth < 768) {
                        onToggle();
                      }
                    }}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    {!collapsed && (
                      <span className="font-medium">{item.title}</span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </motion.aside>
    </>
  );
}

export default Sidebar;
