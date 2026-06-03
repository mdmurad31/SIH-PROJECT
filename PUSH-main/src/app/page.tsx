
// @/app/page.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Award, ArrowRight, Recycle, Map, AlertCircle, BarChart } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import LiquidEther from '@/components/LiquidEther';
import LoadingScreen from '@/components/LoadingScreen';
import { useLanguage } from '@/context/language-context';
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack';
import { getPoints } from '@/lib/points';
import CircularGallery from '@/components/CircularGallery';
import ScrollReveal from '@/components/ScrollReveal';

const quickActions = [
  {
    key: 'segregationGuide',
    href: '/segregation',
    icon: <Recycle className="size-8 text-primary" />,
  },
  {
    key: 'findBins',
    href: '/bins',
    icon: <Map className="size-8 text-primary" />,
  },
  {
    key: 'trackCollection',
    href: '/tracking',
    icon: <BarChart className="size-8 text-primary" />,
  },
  {
    key: 'reportIssue',
    href: '/report',
    icon: <AlertCircle className="size-8 text-primary" />,
  },
];

const wasteFacts = [
    { text: 'Waste management reduces pollution, conserving resources and protecting natural habitats.' },
    { text: 'Recycling one ton of paper saves seventeen trees and valuable energy.' },
    { text: 'Proper waste segregation improves recycling efficiency and reduces landfill burden.' },
    { text: 'Composting organic waste creates natural fertilizer, enriching soil and crops.' },
    { text: 'Effective waste systems support sustainability, community health, and economic growth.' },
];


export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [points, setPoints] = useState(0);
  const mainRef = useRef(null);
  const { t } = useLanguage();
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    
    const fetchPoints = async () => {
      const currentPoints = await getPoints();
      setPoints(currentPoints);
    }
    fetchPoints();

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0">
        <LiquidEther />
      </div>
      <div ref={mainRef} className="relative z-10 container mx-auto p-4 md:p-8">
        <div className="flex flex-col gap-16">
          <section className="pt-16 text-center">
            <header className="space-y-2">
              <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-primary">Swachh Sahayak</h1>
               <p className="text-lg text-muted-foreground">{t('homeSubtitle')}</p>
            </header>
          </section>

          <section className="flex items-center justify-center -mt-8 mb-8">
             <Card className="w-full max-w-2xl border-none shadow-none bg-transparent">
                <CardHeader className="flex flex-row items-center justify-between">
                <div className="space-y-1">
                    <CardTitle className="text-2xl">{t('yourGreenRewards')}</CardTitle>
                    <CardDescription>{t('keepUpTheGreatWork')}</CardDescription>
                </div>
                <div className="flex items-center gap-4">
                    <div className="text-right">
                    <p className="text-4xl font-bold text-accent">{points.toLocaleString()}</p>
                    <p className="text-sm font-medium text-accent">{t('greenPoints')}</p>
                    </div>
                    <Award className="size-12 text-accent" />
                </div>
                </CardHeader>
                <CardContent>
                <Link href="/rewards">
                    <Button variant="default">
                    {t('viewRewards')} <ArrowRight className="ml-2" />
                    </Button>
                </Link>
                </CardContent>
            </Card>
          </section>
          
           <section className="text-center -my-8 bg-transparent">
            <ScrollReveal>
             India produces 150,000 tonnes of waste daily, 3.4M tonnes plastic (60% uncollected), 3.2M e-waste, 6–7M food wasted, 280B tonnes groundwater polluted, 1.67M air pollution deaths, 7M industrial waste, only 30–35% urban waste recycled.
            </ScrollReveal>
          </section>

          <section className="mb-16">
            <ScrollStack useWindowScroll={true}>
              <ScrollStackItem itemClassName="bg-transparent backdrop-blur-sm">
                <div className="flex flex-col items-center justify-center h-full gap-4">
                    <h2 className="text-4xl font-bold text-center">Prevention</h2>
                    <p className="text-center text-xl">The most effective way to manage waste is to not create it in the first place. Learn how to reduce, reuse, and refuse.</p>
                </div>
              </ScrollStackItem>
              <ScrollStackItem itemClassName="bg-transparent backdrop-blur-sm">
                  <h2 className="text-4xl font-bold text-center">Segregation</h2>
                  <p className="text-center text-xl mt-4">Learn to separate waste correctly into Wet, Dry, and Hazardous categories to enable effective recycling.</p>
              </ScrollStackItem>
              <ScrollStackItem itemClassName="bg-transparent backdrop-blur-sm">
                  <h2 className="text-4xl font-bold text-center">Collection</h2>
                  <p className="text-center text-xl mt-4">Ensure timely pickup of segregated waste from your doorstep by tracking municipal trucks.</p>
              </ScrollStackItem>
              <ScrollStackItem itemClassName="bg-transparent backdrop-blur-sm">
                  <h2 className="text-4xl font-bold text-center">Recycling</h2>
                  <p className="text-center text-xl mt-4">Understand how your segregated waste is transformed into new products, conserving resources and energy.</p>
              </ScrollStackItem>
              <ScrollStackItem itemClassName="bg-transparent backdrop-blur-sm">
                  <h2 className="text-4xl font-bold text-center">Disposal</h2>
                  <p className="text-center text-xl mt-4">Follow the journey of non-recyclable waste to scientific landfills, ensuring minimal environmental impact.</p>
              </ScrollStackItem>
            </ScrollStack>
          </section>
          
          <section className="text-center bg-transparent mt-8 mb-8">
             <p className="text-[40px] text-muted-foreground">Smart ways & solutions turning waste into resources, for a cleaner tomorrow.</p>
          </section>

          <section className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">Waste Facts</h2>
            {hasMounted && <CircularGallery items={wasteFacts} font="bold 40px 'PT Sans'" bend={0} textColor="white" />}
          </section>
          
          <section className="text-center">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">{t('quickActions.title')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {quickActions.map((action) => (
                <Card key={action.key} className="text-center flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-transform duration-300 bg-transparent backdrop-blur-sm">
                  <CardHeader className="items-center">
                    {action.icon}
                    <CardTitle>{t(`quickActions.${action.key}.title`)}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{t(`quickActions.${action.key}.description`)}</p>
                  </CardContent>
                  <CardFooter className="justify-center">
                    <Button asChild>
                      <Link href={action.href}>{t('getStarted')} <ArrowRight className="ml-2" /></Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

    