
// src/components/layout/main-layout.tsx
'use client';

import { useState, useEffect } from 'react';
import { StaggeredMenu } from '@/components/StaggeredMenu';
import { usePathname } from 'next/navigation';
import { Home, Recycle, Map, AlertCircle, Award, BarChart, Trash2, BookOpen, Users, ShieldCheck, Trophy, UserCog, Gavel, Inbox } from 'lucide-react';
import { Button } from '../ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/context/language-context';

const allNavItems = [
  { href: '/', label: 'home', icon: Home, roles: ['citizen', 'worker', 'admin'] },
  { href: '/dashboard', label: 'dashboard', icon: BarChart, roles: ['admin', 'citizen'] },
  { href: '/segregation', label: 'segregation', icon: Recycle, roles: ['citizen', 'worker'] },
  { href: '/training', label: 'training', icon: BookOpen, roles: ['citizen'] },
  { href: '/community', label: 'community', icon: Users, roles: ['citizen'] },
  { href: '/leaderboard', label: 'leaderboard', icon: Trophy, roles: ['citizen'] },
  { href: '/green-champions', label: 'greenChampions', icon: ShieldCheck, roles: ['admin', 'citizen'] },
  { href: '/bins', label: 'findBins', icon: Trash2, roles: ['citizen', 'worker'] },
  { href: '/tracking', label: 'trackTrucks', icon: Map, roles: ['citizen', 'worker', 'admin'] },
  { href: '/rewards', label: 'rewards', icon: Award, roles: ['citizen'] },
  { href: '/auction', label: 'auction', icon: Gavel, roles: ['citizen', 'admin'] },
  { href: '/report', label: 'reportIssue', icon: AlertCircle, roles: ['citizen'] },
  { href: '/complaints', label: 'complaintInbox', icon: Inbox, roles: ['admin'] },
  { href: '/worker-training', label: 'workerTraining', icon: Users, roles: ['admin'] },
];

type Role = 'citizen' | 'worker' | 'admin';

export default function MainLayout({ children }: { children: React.ReactNode }) {
    const [hasMounted, setHasMounted] = useState(false);
    const [currentRole, setCurrentRole] = useState<Role>('citizen');
    const { t } = useLanguage();

    useEffect(() => {
        setHasMounted(true);
    }, []);

    const getMenuItemsForRole = (role: Role) => {
        const roleItems = allNavItems
            .filter(item => item.roles.includes(role));
        
        // Custom sort order
        const order = ['home', 'dashboard', 'segregation', 'training', 'community', 'leaderboard', 'greenChampions', 'findBins', 'trackTrucks', 'rewards', 'auction', 'reportIssue', 'complaintInbox', 'workerTraining'];
        
        return roleItems
            .sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label))
            .map(item => ({ ...item, label: t(`nav.${item.label}`), link: item.href }));
    };
    
    const menuItems = getMenuItemsForRole(currentRole);

  return (
    <div className="relative flex min-h-screen flex-col">
       <div className="flex-1 overflow-y-auto">
          {hasMounted && (
            <StaggeredMenu 
                items={menuItems}
                colors={['#1E90FF', '#ADD8E6']}
                accentColor="#FFA500"
                role={currentRole}
                setRole={setCurrentRole}
            />
          )}
          <main className="relative z-10 pt-16">
              {children}
          </main>
      </div>
    </div>
  );
}
