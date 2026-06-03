
// @/app/dashboard/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, XAxis, YAxis } from 'recharts';
import type { ChartConfig } from '@/components/ui/chart';
import { Badge } from '@/components/ui/badge';
import { Link as LinkIcon, Award, FileText, Leaf, Trash2, Zap } from 'lucide-react';
import AnimatedList from '@/components/AnimatedList';
import LoadingScreen from '@/components/LoadingScreen';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Data for Waste Distribution Pie Chart
const wasteDistributionData = [
  { wasteType: 'Wet', count: 450, fill: 'var(--color-wet)' },
  { wasteType: 'Dry', count: 300, fill: 'var(--color-dry)' },
  { wasteType: 'E-waste', count: 250, fill: 'var(--color-ewaste)' },
];

const wasteDistributionConfig = {
  count: {
    label: 'Count',
  },
  wet: {
    label: 'Wet Waste',
    color: 'hsl(var(--chart-1))',
  },
  dry: {
    label: 'Dry Waste',
    color: 'hsl(var(--chart-2))',
  },
  'e-waste': {
    label: 'E-Waste',
    color: 'hsl(var(--chart-3))',
  },
} satisfies ChartConfig;

// Data for Pickup Success Rate Bar Chart
const pickupSuccessData = [
  { ward: 'Ward A', successRate: 92 },
  { ward: 'Ward B', successRate: 85 },
  { ward: 'Ward C', successRate: 97 },
  { ward: 'Ward D', successRate: 89 },
  { ward: 'Ward E', successRate: 94 },
];

const pickupSuccessConfig = {
  successRate: {
    label: 'Success Rate',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

// Data for Daily Reporting Line Chart
const dailyReportsData = [
  { date: 'Jul 1', reports: 22 },
  { date: 'Jul 2', reports: 35 },
  { date: 'Jul 3', reports: 28 },
  { date: 'Jul 4', reports: 42 },
  { date: 'Jul 5', reports: 51 },
  { date: 'Jul 6', reports: 45 },
  { date: 'Jul 7', reports: 60 },
];

const dailyReportsConfig = {
  reports: {
    label: 'Reports',
    color: 'hsl(var(--chart-1))',
  },
} satisfies ChartConfig;

type Block = {
  id: number;
  type: string;
  details: string;
  timestamp: string;
  hash: string;
  previousHash: string;
  icon: React.ReactNode;
};

// Data for Blockchain Ledger
const blockchainData: Block[] = [
  {
    id: 3,
    type: 'Points Awarded',
    details: '+15 Green Points for recycling plastic bottles.',
    timestamp: '2024-07-28 11:45:10',
    hash: '0x8f9a...c3d4',
    previousHash: '0x3e4f...b1a2',
    icon: <Award className="size-5 text-accent" />,
  },
  {
    id: 2,
    type: 'Complaint Filed',
    details: 'Overflowing bin reported at Park Street.',
    timestamp: '2024-07-28 09:22:05',
    hash: '0x3e4f...b1a2',
    previousHash: '0x1c2d...a9b8',
    icon: <FileText className="size-5 text-destructive" />,
  },
  {
    id: 1,
    type: 'Points Awarded',
    details: '+5 Green Points for segregating paper waste.',
    timestamp: '2024-07-27 18:03:55',
    hash: '0x1c2d...a9b8',
    previousHash: '0x0a1b...f7e6',
    icon: <Award className="size-5 text-accent" />,
  },
];

const BlockItem = ({ item, index }: { item: Block; index: number; }) => {
    const total = blockchainData.length;
    return (
    <div>
        <Card className="p-4 transition-shadow hover:shadow-md">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-muted">
                {item.icon}
                </div>
                <div>
                <p className="font-semibold">{item.type}</p>
                <p className="text-sm text-muted-foreground">{item.details}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.timestamp}</p>
                </div>
            </div>
            <Badge variant="outline">Block #{total - index}</Badge>
            </div>
            <div className="mt-4 space-y-2 border-t pt-4 text-xs font-mono">
            <div className="flex flex-wrap items-center">
                <p className="w-24 shrink-0 font-semibold">Hash</p>
                <p className="truncate text-muted-foreground">{item.hash}</p>
            </div>
            <div className="flex flex-wrap items-center">
                <p className="w-24 shrink-0 font-semibold">Prev. Hash</p>
                <p className="truncate text-muted-foreground">{item.previousHash}</p>
            </div>
            </div>
        </Card>
        {index < total - 1 && (
            <div className="my-2 ml-9 flex items-center justify-start">
            <LinkIcon className="h-5 w-5 -rotate-45 text-muted-foreground" />
            </div>
        )}
    </div>
)};


export default function DashboardPage() {
  const [isLoading, setIsLoading] = useState(true);
  const heatmapImage = PlaceHolderImages.find((img) => img.id === 'heatmap-city-map');

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // Show loading screen for 1.5 seconds

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="container mx-auto p-4 md:p-8">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold text-primary">Analytics Dashboard</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Visualizing our collective impact on creating a cleaner city.
        </p>
      </header>

      <div className="mb-6 grid gap-6 sm:grid-cols-1 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">CO₂ Emissions Saved</CardTitle>
            <Leaf className="size-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12,543 kg</div>
            <p className="text-xs text-muted-foreground">Equivalent to planting 200 trees</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Landfill Space Saved</CardTitle>
            <Trash2 className="size-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8,210 m³</div>
            <p className="text-xs text-muted-foreground">Equal to 3 Olympic swimming pools</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Energy Generated</CardTitle>
            <Zap className="size-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3,500 kWh</div>
            <p className="text-xs text-muted-foreground">Enough to power a home for a year</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Waste Distribution</CardTitle>
            <CardDescription>Breakdown of waste types collected this month.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={wasteDistributionConfig}
              className="mx-auto aspect-square max-h-[300px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={wasteDistributionData}
                  dataKey="count"
                  nameKey="wasteType"
                  innerRadius={60}
                  strokeWidth={5}
                />
                <ChartLegend
                  content={<ChartLegendContent nameKey="wasteType" />}
                  className="-translate-y-2 flex-wrap gap-2 [&>*]:basis-1/3 [&>*]:justify-center"
                />
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Pickup Success Rate</CardTitle>
            <CardDescription>Collection success rate by city ward.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={pickupSuccessConfig} className="max-h-[300px] w-full">
              <BarChart accessibilityLayer data={pickupSuccessData}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="ward"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />
                <YAxis domain={[50, 100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="successRate" fill="var(--color-successRate)" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Daily Reporting Trends</CardTitle>
            <CardDescription>Number of issues reported by users in the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={dailyReportsConfig} className="h-[250px] w-full">
              <LineChart
                accessibilityLayer
                data={dailyReportsData}
                margin={{
                  left: 12,
                  right: 12,
                }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <Line
                  dataKey="reports"
                  type="natural"
                  stroke="var(--color-reports)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

       <div className="mt-6 grid grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Littering & Dumping Hotspots</CardTitle>
            <CardDescription>Heatmap showing areas with high reported incidents.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative aspect-video w-full rounded-lg overflow-hidden">
                {heatmapImage && (
                    <Image
                        src={heatmapImage.imageUrl}
                        alt={heatmapImage.description}
                        fill
                        className="object-cover"
                        data-ai-hint={heatmapImage.imageHint}
                    />
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                 {/* Simulated Heatmap Hotspots */}
                 <div className="absolute top-[30%] left-[40%] w-32 h-32 rounded-full bg-red-500/30 blur-2xl animate-pulse"></div>
                 <div className="absolute top-[55%] left-[65%] w-24 h-24 rounded-full bg-yellow-500/30 blur-xl animate-pulse delay-500"></div>
                 <div className="absolute top-[70%] left-[20%] w-28 h-28 rounded-full bg-red-500/40 blur-2xl animate-pulse delay-1000"></div>
                 <div className="absolute top-[25%] left-[15%] w-20 h-20 rounded-full bg-orange-500/30 blur-xl animate-pulse delay-700"></div>
            </div>
          </CardContent>
        </Card>
       </div>

      <div className="mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Blockchain Ledger (Simulation)</CardTitle>
            <CardDescription>
              An immutable, transparent record of all transactions in the ecosystem.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <AnimatedList
                items={blockchainData}
                renderItem={BlockItem}
                itemClassName="mb-0"
                className="max-h-[500px]"
              />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
