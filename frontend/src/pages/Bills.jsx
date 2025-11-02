import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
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
import { Download, Eye, DollarSign, Calendar, CreditCard, Filter, Search } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

export const Bills = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock billing data
  const bills = [
    {
      id: 1,
      household: '247 Maple Street',
      period: 'Jan 2024',
      usage: 14550,
      amount: 145.50,
      status: 'overdue',
      dueDate: '2024-01-15',
      rate: 0.01,
    },
    {
      id: 2,
      household: '183 Oak Avenue',
      period: 'Jan 2024',
      usage: 12960,
      amount: 129.60,
      status: 'pending',
      dueDate: '2024-01-20',
      rate: 0.01,
    },
    {
      id: 3,
      household: '056 Pine Road',
      period: 'Jan 2024',
      usage: 5940,
      amount: 59.40,
      status: 'paid',
      dueDate: '2024-01-18',
      rate: 0.01,
    },
    {
      id: 4,
      household: '312 Birch Lane',
      period: 'Jan 2024',
      usage: 11250,
      amount: 112.50,
      status: 'pending',
      dueDate: '2024-01-22',
      rate: 0.01,
    },
    {
      id: 5,
      household: '129 Cedar Drive',
      period: 'Jan 2024',
      usage: 4680,
      amount: 46.80,
      status: 'paid',
      dueDate: '2024-01-16',
      rate: 0.01,
    },
    {
      id: 6,
      household: '478 Elm Circle',
      period: 'Jan 2024',
      usage: 8670,
      amount: 86.70,
      status: 'paid',
      dueDate: '2024-01-19',
      rate: 0.01,
    },
    {
      id: 7,
      household: '621 Ash Boulevard',
      period: 'Jan 2024',
      usage: 15360,
      amount: 153.60,
      status: 'overdue',
      dueDate: '2024-01-14',
      rate: 0.01,
    },
  ];

  const getStatusConfig = (status) => {
    const configs = {
      paid: { color: 'success', label: 'Paid', variant: 'outline' },
      pending: { color: 'warning', label: 'Pending', variant: 'outline' },
      overdue: { color: 'destructive', label: 'Overdue', variant: 'destructive' },
    };
    return configs[status] || configs.pending;
  };

  const filteredBills = bills.filter((bill) => {
    const matchesSearch = bill.household.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || bill.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const totalRevenue = bills.reduce((sum, bill) => sum + (bill.status === 'paid' ? bill.amount : 0), 0);
  const pendingAmount = bills.reduce((sum, bill) => sum + (bill.status === 'pending' ? bill.amount : 0), 0);
  const overdueAmount = bills.reduce((sum, bill) => sum + (bill.status === 'overdue' ? bill.amount : 0), 0);

  const handlePayment = (billId) => {
    toast.success('Payment processed successfully!', {
      description: `Bill #${billId} has been marked as paid.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="card-hover border-l-4" style={{ borderLeftColor: 'hsl(var(--success))' }}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Total Revenue</p>
                <h3 className="text-3xl font-bold text-foreground">${totalRevenue.toFixed(2)}</h3>
                <p className="text-sm text-success mt-1">Collected this month</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover border-l-4" style={{ borderLeftColor: 'hsl(var(--warning))' }}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Pending Payments</p>
                <h3 className="text-3xl font-bold text-foreground">${pendingAmount.toFixed(2)}</h3>
                <p className="text-sm text-warning mt-1">Awaiting payment</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center">
                <Calendar className="w-6 h-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="card-hover border-l-4" style={{ borderLeftColor: 'hsl(var(--destructive))' }}>
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Overdue Amount</p>
                <h3 className="text-3xl font-bold text-foreground">${overdueAmount.toFixed(2)}</h3>
                <p className="text-sm text-destructive mt-1">Requires attention</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-destructive" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bills Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">Water Bills</CardTitle>
              <CardDescription>Manage and track household water billing</CardDescription>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Download className="w-4 h-4 mr-2" />
              Export All
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by household..."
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
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Household</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Usage (Gal)</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBills.map((bill) => {
                const statusConfig = getStatusConfig(bill.status);
                return (
                  <TableRow key={bill.id} className="hover:bg-muted/50 smooth-transition">
                    <TableCell className="font-medium">{bill.household}</TableCell>
                    <TableCell>{bill.period}</TableCell>
                    <TableCell>{bill.usage.toLocaleString()}</TableCell>
                    <TableCell className="font-semibold text-foreground">
                      ${bill.amount.toFixed(2)}
                    </TableCell>
                    <TableCell className="text-muted-foreground">{bill.dueDate}</TableCell>
                    <TableCell>
                      <Badge
                        variant={statusConfig.variant}
                        className="flex items-center gap-1 w-fit"
                        style={{
                          borderColor: `hsl(var(--${statusConfig.color}))`,
                          color: `hsl(var(--${statusConfig.color}))`,
                        }}
                      >
                        {statusConfig.label}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4 mr-1" />
                              View
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Bill Details</DialogTitle>
                              <DialogDescription>
                                Invoice for {bill.household}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 mt-4">
                              <div className="p-4 rounded-lg bg-muted/50">
                                <div className="flex justify-between items-center mb-2">
                                  <span className="text-sm text-muted-foreground">Bill ID</span>
                                  <span className="font-medium text-foreground">#{bill.id.toString().padStart(6, '0')}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                  <span className="text-sm text-muted-foreground">Billing Period</span>
                                  <span className="font-medium text-foreground">{bill.period}</span>
                                </div>
                              </div>

                              <Separator />

                              <div className="space-y-2">
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Water Usage</span>
                                  <span className="font-medium text-foreground">{bill.usage.toLocaleString()} gallons</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Rate per Gallon</span>
                                  <span className="font-medium text-foreground">${bill.rate.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                  <span className="text-muted-foreground">Service Fee</span>
                                  <span className="font-medium text-foreground">$10.00</span>
                                </div>
                              </div>

                              <Separator />

                              <div className="flex justify-between items-center">
                                <span className="text-lg font-semibold text-foreground">Total Amount</span>
                                <span className="text-2xl font-bold text-primary">${bill.amount.toFixed(2)}</span>
                              </div>

                              <div className="flex justify-between items-center p-3 rounded-lg bg-muted/50">
                                <span className="text-sm text-muted-foreground">Due Date</span>
                                <span className="font-medium text-foreground">{bill.dueDate}</span>
                              </div>

                              <div className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">Status</span>
                                <Badge
                                  variant={statusConfig.variant}
                                  style={{
                                    borderColor: `hsl(var(--${statusConfig.color}))`,
                                    color: `hsl(var(--${statusConfig.color}))`,
                                  }}
                                >
                                  {statusConfig.label}
                                </Badge>
                              </div>

                              {bill.status !== 'paid' && (
                                <Button
                                  className="w-full mt-4 bg-primary text-primary-foreground hover:bg-primary/90"
                                  onClick={() => handlePayment(bill.id)}
                                >
                                  <CreditCard className="w-4 h-4 mr-2" />
                                  Process Payment
                                </Button>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                        {bill.status !== 'paid' && (
                          <Button
                            variant="default"
                            size="sm"
                            className="bg-primary text-primary-foreground hover:bg-primary/90"
                            onClick={() => handlePayment(bill.id)}
                          >
                            Pay Now
                          </Button>
                        )}
                      </div>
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

export default Bills;