import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { theme } from '../../constants/theme';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  avatar?: string;
}

const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'like',
    title: 'John Doe liked your post',
    message: 'React Native Development Tips',
    timestamp: '2 minutes ago',
    isRead: false,
    avatar: 'https://picsum.photos/40/40?random=1',
  },
  {
    id: '2',
    type: 'comment',
    title: 'Jane Smith commented on your post',
    message: 'Great tips! Thanks for sharing.',
    timestamp: '5 minutes ago',
    isRead: false,
    avatar: 'https://picsum.photos/40/40?random=2',
  },
  {
    id: '3',
    type: 'follow',
    title: 'Mike Johnson started following you',
    message: '',
    timestamp: '10 minutes ago',
    isRead: true,
    avatar: 'https://picsum.photos/40/40?random=3',
  },
  {
    id: '4',
    type: 'mention',
    title: 'Sarah Wilson mentioned you in a post',
    message: 'Check out this amazing tutorial by @you',
    timestamp: '1 hour ago',
    isRead: true,
    avatar: 'https://picsum.photos/40/40?random=4',
  },
  {
    id: '5',
    type: 'system',
    title: 'Welcome to Social Media Dashboard!',
    message: 'Your account has been successfully created.',
    timestamp: '2 hours ago',
    isRead: true,
  },
  {
    id: '6',
    type: 'like',
    title: 'Alex Brown liked your post',
    message: 'TypeScript Best Practices',
    timestamp: '3 hours ago',
    isRead: true,
    avatar: 'https://picsum.photos/40/40?random=5',
  },
];

const getNotificationIcon = (type: Notification['type']) => {
  switch (type) {
    case 'like':
      return '❤️';
    case 'comment':
      return '💬';
    case 'follow':
      return '👤';
    case 'mention':
      return '📢';
    case 'system':
      return '🔔';
    default:
      return '📱';
  }
};

const getNotificationColor = (type: Notification['type']) => {
  switch (type) {
    case 'like':
      return theme.colors.error;
    case 'comment':
      return theme.colors.primary;
    case 'follow':
      return theme.colors.success;
    case 'mention':
      return theme.colors.warning;
    case 'system':
      return theme.colors.secondary;
    default:
      return theme.colors.textSecondary;
  }
};

export const NotificationsScreen: React.FC = () => {
  const renderNotification = ({ item }: { item: Notification }) => (
    <TouchableOpacity
      style={[
        styles.notificationItem,
        !item.isRead && styles.unreadNotification,
      ]}
    >
      <View style={styles.notificationContent}>
        <View style={styles.notificationHeader}>
          {item.avatar ? (
            <Image source={{ uri: item.avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.iconContainer, { backgroundColor: getNotificationColor(item.type) }]}>
              <Text style={styles.iconText}>{getNotificationIcon(item.type)}</Text>
            </View>
          )}
          <View style={styles.notificationInfo}>
            <Text style={styles.notificationTitle}>{item.title}</Text>
            {item.message && (
              <Text style={styles.notificationMessage} numberOfLines={2}>
                {item.message}
              </Text>
            )}
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </View>
        </View>
        {!item.isRead && <View style={styles.unreadDot} />}
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyTitle}>No notifications</Text>
      <Text style={styles.emptySubtitle}>
        You're all caught up! New notifications will appear here.
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications</Text>
        <TouchableOpacity style={styles.markAllReadButton}>
          <Text style={styles.markAllReadText}>Mark all as read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={mockNotifications}
        renderItem={renderNotification}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmptyState}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.text,
  },
  markAllReadButton: {
    padding: theme.spacing.sm,
  },
  markAllReadText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  notificationItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  unreadNotification: {
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notificationHeader: {
    flexDirection: 'row',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: theme.spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  iconText: {
    fontSize: 16,
  },
  notificationInfo: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  notificationMessage: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    lineHeight: 20,
  },
  timestamp: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginLeft: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
});
