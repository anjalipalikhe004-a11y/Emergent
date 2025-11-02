import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, Filter, Download, Eye, AlertCircle, CheckCircle2, AlertTriangle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export const Households = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedHousehold, setSelectedHousehold] = useState(null);

  // Mock household data
  const households = [
    { id: 1, address: '247 Maple Street', residents: 4, usage: 485, status: 'critical', lastReading: '2 hours ago' },
    { id: 2, address: '183 Oak Avenue', residents: 3, usage: 432, status: 'high', lastReading: '3 hours ago' },
    { id: 3, address: '056 Pine Road', residents: 2, usage: 198, status: 'normal', lastReading: '1 hour ago' },
    { id: 4, address: '312 Birch Lane', residents: 5, usage: 375, status: 'high', lastReading: '4 hours ago' },
    { id: 5, address: '129 Cedar Drive', residents: 3, usage: 156, status: 'low', lastReading: '2 hours ago' },
    { id: 6, address: '478 Elm Circle', residents: 4, usage: 289, status: 'normal', lastReading: '5 hours ago' },
    { id: 7, address: '095 Willow Court', residents: 2, usage: 142, status: 'low', lastReading: '1 hour ago' },
    { id: 8, address: '621 Ash Boulevard', residents: 6, usage: 512, status: 'critical', lastReading: '3 hours ago' },
    { id: 9, address: '334 Spruce Way', residents: 3, usage: 267, status: 'normal', lastReading: '2 hours ago' },
    { id: 10, address: '189 Fir Street', residents: 4, usage: 321, status: 'normal', lastReading: '4 hours ago' },
  ];

  const getStatusConfig = (status) => {
    const configs = {
      critical: { color: 'destructive', icon: AlertCircle, label: 'Critical' },
      high: { color: 'warning', icon: AlertTriangle, label: 'High' },
      normal: { color: 'primary', icon: CheckCircle2, label: 'Normal' },
      low: { color: 'success', icon: CheckCircle2, label: 'Low' },
    };
    return configs[status] || configs.normal;
  };

  const filteredHouseholds = households.filter((h) => {
    const matchesSearch = h.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || h.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Mock data for household detail chart
  const householdDetailData = [
    { day: 'Mon', usage: 65 },
    { day: 'Tue', usage: 72 },
    { day: 'Wed', usage: 58 },
    { day: 'Thu', usage: 78 },
    { day: 'Fri', usage: 69 },
    { day: 'Sat', usage: 85 },
    { day: 'Sun', usage: 58 },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Actions */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Household Management</CardTitle>
              <CardDescription>Monitor and manage water usage across all households</CardDescription>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by address..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-[200px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High Usage</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="low">Low Usage</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Households Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Address</TableHead>
                <TableHead>Residents</TableHead>
                <TableHead>Usage (Gal/Day)</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Reading</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHouseholds.map((household) => {
                const statusConfig = getStatusConfig(household.status);
                const StatusIcon = statusConfig.icon;
                return (
                  <TableRow key={household.id} className="hover:bg-muted/50 smooth-transition">
                    <TableCell className="font-medium">{household.address}</TableCell>
                    <TableCell>{household.residents} people</TableCell>
                    <TableCell>
                      <span className="font-semibold text-foreground">{household.usage}</span>
                      <span className="text-muted-foreground text-sm ml-1">gal</span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`flex items-center gap-1 w-fit`}
                        style={{
                          borderColor: `hsl(var(--${statusConfig.color}))`,
                          color: `hsl(var(--${statusConfig.color}))`,
                        }}
                      >
                        <StatusIcon className="w-3 h-3" />
                        {statusConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{household.lastReading}</TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedHousehold(household)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Household Details - {household.address}</DialogTitle>
                            <DialogDescription>
                              Detailed water usage information and patterns
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-6 mt-4">
                            {/* Stats Grid */}
                            <div className="grid grid-cols-3 gap-4">
                              <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-sm text-muted-foreground mb-1">Residents</p>
                                <p className="text-2xl font-bold text-foreground">{household.residents}</p>
                              </div>
                              <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-sm text-muted-foreground mb-1">Daily Usage</p>
                                <p className="text-2xl font-bold text-foreground">{household.usage} gal</p>
                              </div>
                              <div className="p-4 rounded-lg bg-muted/50">
                                <p className="text-sm text-muted-foreground mb-1">Per Capita</p>
                                <p className="text-2xl font-bold text-foreground">
                                  {Math.round(household.usage / household.residents)} gal
                                </p>
                              </div>
                            </div>

                            {/* Usage Chart */}
                            <div>
                              <h4 className="font-semibold text-foreground mb-4">Weekly Usage Pattern</h4>
                              <ResponsiveContainer width="100%" height={200}>
                                <LineChart data={householdDetailData}>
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
                                  <Line
                                    type="monotone"
                                    dataKey="usage"
                                    stroke="hsl(var(--primary))"
                                    strokeWidth={2}
                                    dot={{ fill: 'hsl(var(--primary))' }}
                                  />
                                </LineChart>
                              </ResponsiveContainer>
                            </div>

                            {/* Additional Info */}
                            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                              <div>
                                <p className="text-sm text-muted-foreground">Last Reading</p>
                                <p className="font-medium text-foreground">{household.lastReading}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Status</p>
                                <Badge
                                  variant="outline"
                                  className="flex items-center gap-1 w-fit mt-1"
                                  style={{
                                    borderColor: `hsl(var(--${statusConfig.color}))`,
                                    color: `hsl(var(--${statusConfig.color}))`,
                                  }}
                                >
                                  <StatusIcon className="w-3 h-3" />
                                  {statusConfig.label}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default Households;