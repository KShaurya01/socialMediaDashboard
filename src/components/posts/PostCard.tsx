import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useGetUserByIdQuery } from '../../store/apiSlice';
import { Post, RootStackParamList } from '../../types';
import { theme } from '../../constants/theme';

type PostCardNavigationProp = StackNavigationProp<RootStackParamList, 'PostDetail'>;

interface PostCardProps {
  post: Post;
}

export const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const navigation = useNavigation<PostCardNavigationProp>();
  const [reactions, setReactions] = useState(post.reactions || {
    likes: Math.floor(Math.random() * 50),
    dislikes: Math.floor(Math.random() * 10),
    love: Math.floor(Math.random() * 20),
    haha: Math.floor(Math.random() * 15),
    wow: Math.floor(Math.random() * 8),
    sad: Math.floor(Math.random() * 5),
    angry: Math.floor(Math.random() * 3),
  });

  const { data: user, isLoading: userLoading } = useGetUserByIdQuery(post.userId);

  const handleReaction = (reactionType: keyof typeof reactions) => {
    setReactions(prev => ({
      ...prev,
      [reactionType]: prev[reactionType] + 1,
    }));
  };

  const handlePostPress = () => {
    navigation.navigate('PostDetail', { postId: post.id });
  };

  const handleShare = () => {
    Alert.alert('Share', 'Sharing functionality would be implemented here');
  };

  const handleBookmark = () => {
    Alert.alert('Bookmark', 'Post bookmarked!');
  };

  const reactionEmojis = {
    likes: '👍',
    dislikes: '👎',
    love: '❤️',
    haha: '😂',
    wow: '😮',
    sad: '😢',
    angry: '😠',
  };

  return (
    <TouchableOpacity style={styles.container} onPress={handlePostPress}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          {user?.avatar ? (
            <Image source={{ uri: user.avatar }} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0) || 'U'}
              </Text>
            </View>
          )}
          <View style={styles.userDetails}>
            <Text style={styles.userName}>
              {userLoading ? 'Loading...' : user?.name || 'Unknown User'}
            </Text>
            <Text style={styles.userHandle}>
              @{user?.username || 'user'}
            </Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreButton}>
          <Text style={styles.moreText}>⋯</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body} numberOfLines={3}>
          {post.body}
        </Text>
        
        {post.imageUrl && (
          <Image source={{ uri: post.imageUrl }} style={styles.postImage} />
        )}

        {post.tags && post.tags.length > 0 && (
          <View style={styles.tagsContainer}>
            {post.tags.slice(0, 3).map((tag, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <View style={styles.reactionsContainer}>
          {Object.entries(reactions).map(([type, count]) => (
            <TouchableOpacity
              key={type}
              style={styles.reactionButton}
              onPress={() => handleReaction(type as keyof typeof reactions)}
            >
              <Text style={styles.reactionEmoji}>
                {reactionEmojis[type as keyof typeof reactionEmojis]}
              </Text>
              <Text style={styles.reactionCount}>{count}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <Text style={styles.actionIcon}>📤</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleBookmark}>
            <Text style={styles.actionIcon}>🔖</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: theme.spacing.sm,
  },
  avatarPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  avatarText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  userHandle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
  moreButton: {
    padding: theme.spacing.xs,
  },
  moreText: {
    fontSize: 20,
    color: theme.colors.textSecondary,
  },
  content: {
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  body: {
    fontSize: 16,
    color: theme.colors.text,
    lineHeight: 24,
  },
  postImage: {
    width: '100%',
    height: 200,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: theme.spacing.sm,
  },
  tag: {
    backgroundColor: theme.colors.primary + '20',
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
  },
  tagText: {
    fontSize: 12,
    color: theme.colors.primary,
    fontWeight: '500',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reactionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    flex: 1,
  },
  reactionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: theme.spacing.md,
    marginBottom: theme.spacing.xs,
  },
  reactionEmoji: {
    fontSize: 16,
    marginRight: 4,
  },
  reactionCount: {
    fontSize: 12,
    color: theme.colors.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
  },
  actionButton: {
    padding: theme.spacing.sm,
    marginLeft: theme.spacing.sm,
  },
  actionIcon: {
    fontSize: 18,
  },
});
