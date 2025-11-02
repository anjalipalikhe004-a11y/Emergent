import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, Bell, CheckCircle2, Info, Trash2, Check } from 'lucide-react';
import { toast } from 'sonner';

export const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'critical',
      title: 'Critical Water Usage Alert',
      message: 'House #247 has exceeded 150% of average usage. Immediate attention required.',
      household: '247 Maple Street',
      timestamp: '2 hours ago',
      read: false,
    },
    {
      id: 2,
      type: 'warning',
      title: 'High Usage Warning',
      message: 'House #183 is showing abnormally high water usage for this time of day.',
      household: '183 Oak Avenue',
      timestamp: '3 hours ago',
      read: false,
    },
    {
      id: 3,
      type: 'info',
      title: 'Billing Cycle Complete',
      message: 'Monthly billing cycle has been completed for all households.',
      household: null,
      timestamp: '5 hours ago',
      read: true,
    },
    {
      id: 4,
      type: 'success',
      title: 'Payment Received',
      message: 'Payment of $145.50 has been successfully processed.',
      household: '056 Pine Road',
      timestamp: '1 day ago',
      read: true,
    },
    {
      id: 5,
      type: 'warning',
      title: 'Overdue Payment',
      message: 'Water bill payment is overdue. Please settle the outstanding amount.',
      household: '621 Ash Boulevard',
      timestamp: '1 day ago',
      read: false,
    },
    {
      id: 6,
      type: 'info',
      title: 'System Maintenance',
      message: 'Scheduled maintenance will occur tonight from 2 AM to 4 AM.',
      household: null,
      timestamp: '2 days ago',
      read: true,
    },
    {
      id: 7,
      type: 'success',
      title: 'Usage Reduction',
      message: 'Great job! Overall water usage has decreased by 8% this month.',
      household: null,
      timestamp: '3 days ago',
      read: true,
    },
    {
      id: 8,
      type: 'critical',
      title: 'Possible Leak Detected',
      message: 'Unusual continuous flow detected. Possible leak at this location.',
      household: '312 Birch Lane',
      timestamp: '3 days ago',
      read: true,
    },
  ]);

  const getNotificationConfig = (type) => {
    const configs = {
      critical: {
        icon: AlertTriangle,
        color: 'destructive',
        bgColor: 'hsl(var(--destructive) / 0.1)',
        borderColor: 'hsl(var(--destructive))',
      },
      warning: {
        icon: AlertTriangle,
        color: 'warning',
        bgColor: 'hsl(var(--warning) / 0.1)',
        borderColor: 'hsl(var(--warning))',
      },
      success: {
        icon: CheckCircle2,
        color: 'success',
        bgColor: 'hsl(var(--success) / 0.1)',
        borderColor: 'hsl(var(--success))',
      },
      info: {
        icon: Info,
        color: 'primary',
        bgColor: 'hsl(var(--primary) / 0.1)',
        borderColor: 'hsl(var(--primary))',
      },
    };
    return configs[type] || configs.info;
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif))
    );
    toast.success('Notification marked as read');
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })));
    toast.success('All notifications marked as read');
  };

  const deleteNotification = (id) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id));
    toast.success('Notification deleted');
  };

  const unreadCount = notifications.filter((n) => !n.read).length;
  const unreadNotifications = notifications.filter((n) => !n.read);
  const readNotifications = notifications.filter((n) => n.read);

  const NotificationCard = ({ notification }) => {
    const config = getNotificationConfig(notification.type);
    const Icon = config.icon;

    return (
      <Card
        className={`card-hover border-l-4 ${
          !notification.read ? 'bg-muted/30' : ''
        }`}
        style={{ borderLeftColor: config.borderColor }}
      >
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: config.bgColor }}
            >
              <Icon className="w-5 h-5" style={{ color: config.borderColor }} />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-semibold text-foreground">{notification.title}</h4>
                  {notification.household && (
                    <p className="text-sm text-muted-foreground mt-1">
                      {notification.household}
                    </p>
                  )}
                </div>
                {!notification.read && (
                  <Badge className="bg-primary text-primary-foreground">New</Badge>
                )}
              </div>
              <p className="text-sm text-muted-foreground">{notification.message}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  {notification.timestamp}
                </span>
                <div className="flex items-center gap-2">
                  {!notification.read && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => markAsRead(notification.id)}
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Mark Read
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => deleteNotification(notification.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Bell className="w-6 h-6 text-primary" />
                Notifications
                {unreadCount > 0 && (
                  <Badge className="bg-primary text-primary-foreground">
                    {unreadCount} new
                  </Badge>
                )}
              </CardTitle>
              <CardDescription>Stay updated with water usage alerts and system notifications</CardDescription>
            </div>
            {unreadCount > 0 && (
              <Button
                variant="outline"
                onClick={markAllAsRead}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Check className="w-4 h-4 mr-2" />
                Mark All as Read
              </Button>
            )}
          </div>
        </CardHeader>
      </Card>

      {/* Notifications Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="all">
            All ({notifications.length})
          </TabsTrigger>
          <TabsTrigger value="unread">
            Unread ({unreadCount})
          </TabsTrigger>
          <TabsTrigger value="read">
            Read ({readNotifications.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {notifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No notifications yet</p>
              </CardContent>
            </Card>
          ) : (
            notifications.map((notification) => (
              <NotificationCard key={notification.id} notification={notification} />
            ))
          )}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          {unreadNotifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-success mx-auto mb-4" />
                <p className="text-muted-foreground">You're all caught up!</p>
              </CardContent>
            </Card>
          ) : (
            unreadNotifications.map((notification) => (
              <NotificationCard key={notification.id} notification={notification} />
            ))
          )}
        </TabsContent>

        <TabsContent value="read" className="space-y-4">
          {readNotifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <Info className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No read notifications</p>
              </CardContent>
            </Card>
          ) : (
            readNotifications.map((notification) => (
              <NotificationCard key={notification.id} notification={notification} />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Notifications;