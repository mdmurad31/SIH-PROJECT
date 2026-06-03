
// @/app/training/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
import { PlayCircle, BrainCircuit, CheckCircle, BookOpen, Award } from 'lucide-react';
import LoadingScreen from '@/components/LoadingScreen';
import { Certificate } from '@/components/Certificate';

const trainingModules = [
  {
    id: 'segregation',
    title: 'Waste Segregation Basics',
    lessons: [
      { id: 'l1', title: 'Introduction to Wet, Dry & Hazardous Waste', description: 'Learn the fundamental categories of household waste as per Swachh Bharat guidelines.', completed: false },
      { id: 'l2', title: 'The Importance of E-Waste Segregation', description: 'Understand why electronic waste needs special handling and its impact on the environment.', completed: false },
      { id: 'l3', title: 'Quiz: Identify the Bin!', description: 'A quick quiz to test your knowledge on basic sorting.', completed: false },
    ]
  },
  {
    id: 'composting',
    title: 'Composting 101',
    lessons: [
      { id: 'l4', title: 'Setting up Your First Compost Kit', description: 'A step-by-step video guide to start composting at home.', completed: false },
      { id: 'l5', title: 'Do\'s and Don\'ts of Composting', description: 'What can and cannot be added to your compost pile.', completed: false },
    ]
  },
  {
    id: 'community',
    title: 'Community Responsibility',
    lessons: [
      { id: 'l6', title: 'How to Report Illegal Dumping', description: 'Learn to use the app to report issues effectively.', completed: false },
      { id: 'l7', title: 'Organizing a Cleaning Drive', description: 'A guide on mobilizing your community for a cleaner neighborhood.', completed: false },
    ]
  },
  {
    id: 'incentives',
    title: 'Understanding the Green Points System',
    lessons: [
      { id: 'l8', title: 'How to Earn Green Points', description: 'Discover all the ways you can contribute and get rewarded.', completed: false },
      { id: 'l9', title: 'Redeeming Your Rewards', description: 'Learn how to use your points in the eco-store.', completed: false },
    ],
  },
  {
    id: 'advanced',
    title: 'Advanced Waste Topics',
    lessons: [
      { id: 'l10', title: 'Introduction to the Circular Economy', description: 'Understand the principles of reducing, reusing, and recycling.', completed: false },
      { id: 'l11', title: 'Special Handling: Medical & Sanitary Waste', description: 'Learn the correct procedures for disposing of sensitive waste materials safely.', completed: false },
    ],
  },
];

export default function TrainingPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [modules, setModules] = useState(trainingModules);
  const [showCertificate, setShowCertificate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);
  
  const handleLessonToggle = (moduleId: string, lessonId: string) => {
    const newModules = modules.map(module => {
        if (module.id === moduleId) {
          return {
            ...module,
            lessons: module.lessons.map(lesson =>
              lesson.id === lessonId ? { ...lesson, completed: !lesson.completed } : lesson
            ),
          };
        }
        return module;
      });
      setModules(newModules);
  };

  const totalLessons = modules.reduce((acc, module) => acc + module.lessons.length, 0);
  const completedLessons = modules.reduce((acc, module) => acc + module.lessons.filter(l => l.completed).length, 0);
  const progress = totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
  
  useEffect(() => {
    if(progress === 100) {
        // Use a timeout to give the user a moment to see the 100% progress
        const timer = setTimeout(() => setShowCertificate(true), 1000);
        return () => clearTimeout(timer);
    }
  }, [progress]);


  if (isLoading) {
    return <LoadingScreen />;
  }
  
  if (showCertificate) {
    return (
      <div className="container mx-auto p-4 md:p-8 flex flex-col items-center">
          <Certificate name="Aarav Sharma" date={new Date()} />
           <Button onClick={() => setShowCertificate(false)} className="mt-8">
              Review Lessons
            </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Citizen Training Module</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Complete these lessons to become a certified Green Champion!
        </p>
      </header>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen />
            Your Progress
          </CardTitle>
          <CardDescription>
            {completedLessons} out of {totalLessons} lessons completed. Keep it up!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="w-full" />
           <p className="mt-2 text-right text-sm font-bold text-primary">{Math.round(progress)}% Complete</p>
        </CardContent>
      </Card>

      <Accordion type="single" collapsible className="w-full" defaultValue="segregation">
        {modules.map(module => (
          <AccordionItem value={module.id} key={module.id}>
            <AccordionTrigger className="text-xl font-semibold">
              {module.title}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-4">
                {module.lessons.map(lesson => (
                  <li key={lesson.id} className="flex items-center gap-4 rounded-lg border p-4">
                    <Checkbox
                      checked={lesson.completed}
                      onCheckedChange={() => handleLessonToggle(module.id, lesson.id)}
                      className="size-6"
                      id={`lesson-${lesson.id}`}
                    />
                    <div className="flex-1">
                      <label htmlFor={`lesson-${lesson.id}`} className="font-medium">{lesson.title}</label>
                      <p className="text-sm text-muted-foreground">{lesson.description}</p>
                    </div>
                    <div className="flex gap-2">
                       <Button variant="outline" size="sm">
                          <BookOpen className="mr-2" />
                          Start Lesson
                       </Button>
                       <Button variant="default" size="sm">
                          <BrainCircuit className="mr-2" />
                          Start Quiz
                       </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
