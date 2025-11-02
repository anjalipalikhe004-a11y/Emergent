import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { Droplets, TrendingUp, TrendingDown, AlertTriangle, CheckCircle2, Calendar } from 'lucide-react';

export const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('week');

  // Mock data for charts
  const weeklyData = [
    { day: 'Mon', usage: 245, avg: 220 },
    { day: 'Tue', usage: 278, avg: 220 },
    { day: 'Wed', usage: 210, avg: 220 },
    { day: 'Thu', usage: 290, avg: 220 },
    { day: 'Fri', usage: 265, avg: 220 },
    { day: 'Sat', usage: 310, avg: 220 },
    { day: 'Sun', usage: 285, avg: 220 },
  ];

  const monthlyData = [
    { week: 'Week 1', usage: 1850 },
    { week: 'Week 2', usage: 1920 },
    { week: 'Week 3', usage: 1780 },
    { week: 'Week 4', usage: 2100 },
  ];

  const householdDistribution = [
    { name: 'Low Usage', value: 15, color: 'hsl(var(--success))' },
    { name: 'Normal', value: 45, color: 'hsl(var(--primary))' },
    { name: 'High Usage', value: 25, color: 'hsl(var(--warning))' },
    { name: 'Critical', value: 8, color: 'hsl(var(--destructive))' },
  ];

  const topConsumers = [
    { id: 1, household: 'House #247', usage: 485, trend: 'up', percentage: 125 },
    { id: 2, household: 'House #183', usage: 432, trend: 'up', percentage: 115 },
    { id: 3, household: 'House #056', usage: 398, trend: 'down', percentage: 105 },
    { id: 4, household: 'House #312', usage: 375, trend: 'up', percentage: 98 },
    { id: 5, household: 'House #129', usage: 356, trend: 'down', percentage: 92 },
  ];

  const stats = [
    {
      title: 'Total Usage',
      value: '24,582',
      unit: 'Gallons',
      change: '+12.5%',
      trend: 'up',
      icon: Droplets,
      color: 'primary',
    },
    {
      title: 'Active Households',
      value: '93',
      unit: 'Houses',
      change: '+2',
      trend: 'up',
      icon: CheckCircle2,
      color: 'success',
    },
    {
      title: 'High Alerts',
      value: '8',
      unit: 'Warnings',
      change: '-3',
      trend: 'down',
      icon: AlertTriangle,
      color: 'warning',
    },
    {
      title: 'Avg Per House',
      value: '264',
      unit: 'Gal/Day',
      change: '+8.2%',
      trend: 'up',
      icon: TrendingUp,
      color: 'accent',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="card-hover stat-card-gradient border-l-4" style={{ borderLeftColor: `hsl(var(--${stat.color}))` }}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-3xl font-bold text-foreground">{stat.value}</h3>
                      <span className="text-sm text-muted-foreground">{stat.unit}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {stat.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-success" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-destructive" />
                      )}
                      <span className={`text-sm font-medium ${
                        stat.trend === 'up' ? 'text-success' : 'text-destructive'
                      }`}>
                        {stat.change}
                      </span>
                      <span className="text-xs text-muted-foreground ml-1">vs last week</span>
                    </div>
                  </div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center`} style={{ backgroundColor: `hsl(var(--${stat.color}) / 0.1)` }}>
                    <Icon className="w-6 h-6" style={{ color: `hsl(var(--${stat.color}))` }} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Usage Trends */}
        <Card className="lg:col-span-2 card-hover">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl">Water Usage Trends</CardTitle>
                <CardDescription>Daily consumption patterns</CardDescription>
              </div>
              <Tabs value={timeRange} onValueChange={setTimeRange} className="w-auto">
                <TabsList>
                  <TabsTrigger value="week">Week</TabsTrigger>
                  <TabsTrigger value="month">Month</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              {timeRange === 'week' ? (
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="usage"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorUsage)"
                  />
                  <Line
                    type="monotone"
                    dataKey="avg"
                    stroke="hsl(var(--muted-foreground))"
                    strokeDasharray="5 5"
                    dot={false}
                  />
                </AreaChart>
              ) : (
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="week" stroke="hsl(var(--muted-foreground))" />
                  <YAxis stroke="hsl(var(--muted-foreground))" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="usage" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Distribution Pie Chart */}
        <Card className="card-hover">
          <CardHeader>
            <CardTitle className="text-xl">Usage Distribution</CardTitle>
            <CardDescription>Household consumption levels</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={householdDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {householdDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend
                  verticalAlign="bottom"
                  height={36}
                  formatter={(value) => <span className="text-sm text-foreground">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Consumers */}
      <Card className="card-hover">
        <CardHeader>
          <CardTitle className="text-xl">Top Water Consumers</CardTitle>
          <CardDescription>Households with highest usage this week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topConsumers.map((consumer) => (
              <div key={consumer.id} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted smooth-transition">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                  #{consumer.id}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-foreground">{consumer.household}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-foreground">{consumer.usage}</span>
                      <span className="text-sm text-muted-foreground">gal</span>
                      {consumer.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-destructive" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-success" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={consumer.percentage} className="flex-1 h-2" />
                    <span className="text-sm font-medium text-muted-foreground">{consumer.percentage}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;