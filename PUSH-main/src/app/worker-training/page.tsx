
// @/app/worker-training/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Users, ShieldCheck, BookOpen, Video } from 'lucide-react';
import LoadingScreen from '@/components/LoadingScreen';

const workerData = [
  { id: 'WK001', name: 'Ramesh Kumar', ward: 'Ward A', progress: 100, quizScore: 92, status: 'Completed' },
  { id: 'WK002', name: 'Sita Devi', ward: 'Ward B', progress: 80, quizScore: 88, status: 'In Progress' },
  { id: 'WK003', name: 'Anil Singh', ward: 'Ward A', progress: 100, quizScore: 95, status: 'Completed' },
  { id: 'WK004', name: 'Priya Sharma', ward: 'Ward C', progress: 45, quizScore: null, status: 'In Progress' },
  { id: 'WK005', name: 'Vikram Reddy', ward: 'Ward B', progress: 100, quizScore: 89, status: 'Completed' },
  { id: 'WK006', name: 'Meena Gupta', ward: 'Ward D', progress: 20, quizScore: null, status: 'Not Started' },
];

const trainingPhases = [
    { title: "Phase 1: Safety & Gear", description: "Fundamentals of personal protective equipment (PPE) and on-site safety protocols.", progress: 85 },
    { title: "Phase 2: Collection Protocols", description: "Proper handling of Wet, Dry, and Hazardous waste during collection.", progress: 60 },
    { title: "Phase 3: Vehicle Operation", description: "Safe operation and maintenance of waste collection vehicles.", progress: 30 },
]

export default function WorkerTrainingPage() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Completed':
        return <Badge variant="default" className="bg-green-500">Completed</Badge>;
      case 'In Progress':
        return <Badge variant="secondary">In Progress</Badge>;
      case 'Not Started':
        return <Badge variant="destructive">Not Started</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Waste Worker Training</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Admin dashboard for monitoring training completion and performance.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{workerData.length}</div>
            <p className="text-xs text-muted-foreground">Currently enrolled in the program</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{workerData.filter(w => w.status === 'Completed').length}</div>
            <p className="text-xs text-muted-foreground">Workers who completed all phases</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Compliance</CardTitle>
            <ShieldCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Average quiz score post-training</p>
          </CardContent>
        </Card>
      </div>
      
       <Card className="mb-8">
            <CardHeader>
                <CardTitle>Phase-wise Training Program</CardTitle>
                <CardDescription>Monitor the progress of each training phase across all workers.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {trainingPhases.map((phase) => (
                    <div key={phase.title}>
                        <div className="flex justify-between mb-1">
                            <h4 className="font-semibold">{phase.title}</h4>
                            <span className="text-sm font-medium text-primary">{phase.progress}%</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{phase.description}</p>
                        <Progress value={phase.progress} />
                    </div>
                ))}
            </CardContent>
        </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card>
            <CardHeader>
                <CardTitle>Worker Performance</CardTitle>
                <CardDescription>Detailed view of each worker's training status.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Worker ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Ward</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Quiz Score</TableHead>
                    <TableHead>Status</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {workerData.map((worker) => (
                    <TableRow key={worker.id}>
                        <TableCell className="font-medium">{worker.id}</TableCell>
                        <TableCell>{worker.name}</TableCell>
                        <TableCell>{worker.ward}</TableCell>
                        <TableCell>
                            <Progress value={worker.progress} className="w-24" />
                        </TableCell>
                        <TableCell>{worker.quizScore ? `${worker.quizScore}%` : 'N/A'}</TableCell>
                        <TableCell>{getStatusBadge(worker.status)}</TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </CardContent>
            </Card>
        </div>
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Safety Gear Tutorials</CardTitle>
                    <CardDescription>Essential video guides for worker safety.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                        <Video className="mr-2" /> How to Wear a PPE Kit
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                        <Video className="mr-2" /> Using Cut-Resistant Gloves
                    </Button>
                     <Button variant="outline" className="w-full justify-start">
                        <Video className="mr-2" /> Vehicle Safety Checks
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>

    </div>
  );
}
