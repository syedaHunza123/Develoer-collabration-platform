import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  MessageSquare,
  UserPlus,
  ClipboardList,
  MessageCircle,
  Handshake,
  Check,
  Mail,
} from 'lucide-react';
import { useStore } from '@/store/useStore';
import { formatDistanceToNow } from 'date-fns';

const iconMap = {
  message: MessageSquare,
  invite: UserPlus,
  task: ClipboardList,
  comment: MessageCircle,
  request: Handshake,
};

const colorMap = {
  message: 'bg-accent-blue/10 text-accent-blue',
  invite: 'bg-accent-purple/10 text-accent-purple',
  task: 'bg-accent-yellow/10 text-accent-yellow',
  comment: 'bg-accent-green/10 text-accent-green',
  request: 'bg-accent-orange/10 text-accent-orange',
};

export default function Notifications() {
  const { notifications, markNotificationRead, markAllRead } = useStore();
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold mb-1 flex items-center gap-2">
            <Bell className="w-6 h-6 text-accent-blue" />
            Notifications
            {unreadCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-accent-red text-white text-sm font-bold">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-text-secondary">Stay updated with your team's activity</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-bg-secondary border border-border-default hover:bg-bg-tertiary transition-colors text-sm font-medium"
          >
            <Check className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        <AnimatePresence>
          {notifications.map((notification, i) => {
            const Icon = iconMap[notification.type];
            const colorClass = colorMap[notification.type];

            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                className={`flex items-start gap-4 p-4 rounded-xl border transition-all ${
                  notification.read
                    ? 'bg-bg-secondary border-border-default'
                    : 'bg-accent-blue/5 border-accent-blue/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className={`font-medium text-sm ${!notification.read ? 'text-text-primary' : 'text-text-secondary'}`}>
                        {notification.title}
                      </h3>
                      <p className="text-sm text-text-secondary mt-0.5">{notification.content}</p>
                      <p className="text-xs text-text-muted mt-1">
                        {formatDistanceToNow(new Date(notification.timestamp), { addSuffix: true })}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {!notification.read && (
                        <button
                          onClick={() => markNotificationRead(notification.id)}
                          className="p-1.5 rounded-lg hover:bg-bg-tertiary text-text-muted hover:text-accent-blue transition-colors"
                          title="Mark as read"
                        >
                          <Mail className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                {!notification.read && (
                  <div className="w-2 h-2 rounded-full bg-accent-blue flex-shrink-0 mt-2" />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>

        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Bell className="w-12 h-12 text-text-muted mx-auto mb-4" />
            <p className="text-text-secondary">No notifications yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
