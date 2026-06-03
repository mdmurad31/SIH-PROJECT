
// @/app/leaderboard/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Crown, Shield, Star, Search, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';
import LoadingScreen from '@/components/LoadingScreen';
import { cn } from '@/lib/utils';
import AnimatedList from '@/components/AnimatedList';
import LightRays from '@/components/LightRays';

type User = {
  rank: number;
  name: string;
  points: number;
  avatar: string;
};

const users: User[] = [
  { rank: 1, name: 'Aarav Sharma', points: 15200, avatar: '/avatars/01.png' },
  { rank: 2, name: 'Diya Patel', points: 14850, avatar: '/avatars/02.png' },
  { rank: 3, name: 'Vivaan Singh', points: 14500, avatar: '/avatars/03.png' },
  { rank: 4, name: 'Ishaan Reddy', points: 13900, avatar: '/avatars/04.png' },
  { rank: 5, name: 'Anika Gupta', points: 13550, avatar: '/avatars/05.png' },
  { rank: 6, name: 'Kabir Kumar', points: 13200, avatar: '/avatars/06.png' },
  { rank: 7, name: 'Saanvi Joshi', points: 12800, avatar: '/avatars/07.png' },
  { rank: 8, name: 'Advik Das', points: 12450, avatar: '/avatars/08.png' },
  { rank: 9, name: 'Myra Agarwal', points: 12100, avatar: '/avatars/09.png' },
  { rank: 10, name: 'Arjun Nair', points: 11800, avatar: '/avatars/10.png' },
  { rank: 11, name: 'Zara Khan', points: 11500, avatar: '/avatars/11.png' },
  { rank: 12, name: 'Rohan Mehra', points: 11200, avatar: '/avatars/12.png' },
];

const TopUserCard = ({ user, rank }: { user: User; rank: number }) => {
  const rankStyles = [
    { icon: <Crown className="size-8 text-yellow-400" />, card: 'border-yellow-400 bg-yellow-400/10', text: 'text-yellow-400', rank: 'bg-yellow-400' },
    { icon: <Shield className="size-8 text-slate-400" />, card: 'border-slate-400 bg-slate-400/10', text: 'text-slate-400', rank: 'bg-slate-400' },
    { icon: <Star className="size-8 text-orange-400" />, card: 'border-orange-400 bg-orange-400/10', text: 'text-orange-400', rank: 'bg-orange-400' },
  ];
  const style = rankStyles[rank - 1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 * rank }}
      className={cn('relative w-full rounded-xl border-2 p-4 text-center', style.card)}
    >
      <div className="flex justify-center">{style.icon}</div>
      <Avatar className="mx-auto mt-4 h-20 w-20 border-4 border-background">
        <AvatarImage src={`https://i.pravatar.cc/150?u=${user.name}`} />
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>
      <h3 className="mt-4 text-xl font-bold">{user.name}</h3>
      <p className={cn('text-3xl font-bold', style.text)}>{user.points.toLocaleString()}</p>
      <p className="text-sm text-muted-foreground">Green Points</p>
      <div className={cn('absolute -top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white', style.rank)}>
        {user.rank}
      </div>
    </motion.div>
  );
};

const UserRow = ({ item }: { item: User }) => {
    const user = item;
    return (
      <div className="flex items-center gap-4 rounded-lg p-3 transition-colors hover:bg-muted/50">
        <div className="text-lg font-bold text-muted-foreground w-6 text-center">{user.rank}</div>
        <Avatar className="h-12 w-12">
          <AvatarImage src={`https://i.pravatar.cc/150?u=${user.name}`} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{user.name}</p>
          <p className="text-sm text-muted-foreground">Pune, India</p>
        </div>
        <p className="text-lg font-bold text-primary">{user.points.toLocaleString()}</p>
      </div>
)};


export default function LeaderboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('monthly');
  
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const topThree = filteredUsers.slice(0, 3);
  const others = filteredUsers.slice(3);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative container mx-auto p-4 md:p-8">
      <LightRays
          raysColor="hsl(var(--primary))"
          raysOrigin="top-center"
          lightSpread={1.5}
          raysSpeed={0.8}
          rayLength={1.8}
          pulsating={true}
          mouseInfluence={0.2}
          className="fixed inset-0 -z-10"
        />
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Trophy className="size-10" />
          Green Champions Leaderboard
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          See who's leading the charge in making our city cleaner and greener.
        </p>
      </header>
      
      <div className="mb-8 grid grid-cols-1 items-start gap-8 md:grid-cols-3">
          {topThree.map((user, index) => (
              <TopUserCard key={user.rank} user={user} rank={index + 1} />
          ))}
      </div>
      
      <Card>
          <CardHeader>
              <CardTitle>Full Rankings</CardTitle>
               <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input 
                      placeholder="Search for a champion..." 
                      className="pl-10" 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                      <Button variant={activeFilter === 'weekly' ? 'default' : 'outline'} onClick={() => setActiveFilter('weekly')}>Weekly</Button>
                      <Button variant={activeFilter === 'monthly' ? 'default' : 'outline'} onClick={() => setActiveFilter('monthly')}>Monthly</Button>
                      <Button variant={activeFilter === 'all-time' ? 'default' : 'outline'} onClick={() => setActiveFilter('all-time')}>All Time</Button>
                  </div>
              </div>
          </CardHeader>
          <CardContent>
            {others.length > 0 ? (
                <AnimatedList 
                    items={others}
                    renderItem={UserRow}
                    itemClassName='mb-2'
                    className='h-[calc(100vh-32rem)]'
                />
            ) : (
                <p className="text-center text-muted-foreground py-8">No other users found.</p>
            )}
          </CardContent>
      </Card>
    </div>
  );
}
