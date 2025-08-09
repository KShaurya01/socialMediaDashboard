import React, { useState, useCallback, useEffect } from 'react';
import {
  View,
  FlatList,
  RefreshControl,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
  Text,
} from 'react-native';
import { useGetPostsQuery } from '../../store/apiSlice';
import { PostCard } from '../../components/posts/PostCard';
import { Post } from '../../types';
import { theme } from '../../constants/theme';

const POSTS_PER_PAGE = 10;

export const FeedScreen: React.FC = () => {
  const [page, setPage] = useState(1);
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const { data: allPosts, isLoading, isFetching, refetch } = useGetPostsQuery();

  // Initialize posts when data is loaded
  useEffect(() => {
    if (allPosts && posts.length === 0) {
      const initialPosts = allPosts.slice(0, POSTS_PER_PAGE);
      setPosts(initialPosts);
      setHasMore(allPosts.length > POSTS_PER_PAGE);
    }
  }, [allPosts, posts.length]);

  // Simulate pagination
  const loadMorePosts = useCallback(() => {
    if (!allPosts || isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);

    // Simulate API delay
    setTimeout(() => {
      const startIndex = page * POSTS_PER_PAGE;
      const endIndex = startIndex + POSTS_PER_PAGE;
      const newPosts = allPosts.slice(startIndex, endIndex);

      if (newPosts.length > 0) {
        setPosts(prev => [...prev, ...newPosts]);
        setPage(prev => prev + 1);
        setHasMore(endIndex < allPosts.length);
      } else {
        setHasMore(false);
      }

      setIsLoadingMore(false);
    }, 1000);
  }, [allPosts, page, isLoadingMore, hasMore]);

  const handleRefresh = useCallback(async () => {
    setPosts([]);
    setPage(1);
    setHasMore(true);
    await refetch();
  }, [refetch]);

  const renderPost = useCallback(({ item }: { item: Post }) => (
    <PostCard post={item} />
  ), []);

  const renderFooter = useCallback(() => {
    if (!isLoadingMore) return null;

    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color={theme.colors.primary} />
        <Text style={styles.footerText}>Loading more posts...</Text>
      </View>
    );
  }, [isLoadingMore]);

  const handleEndReached = useCallback(() => {
    if (!isLoadingMore && hasMore) {
      loadMorePosts();
    }
  }, [isLoadingMore, hasMore, loadMorePosts]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading posts...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={handleRefresh}
            colors={[theme.colors.primary]}
            tintColor={theme.colors.primary}
          />
        }
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.1}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
        initialNumToRender={5}
        maxToRenderPerBatch={5}
        windowSize={10}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContainer: {
    padding: theme.spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
  footerLoader: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.lg,
  },
  footerText: {
    marginLeft: theme.spacing.sm,
    fontSize: 14,
    color: theme.colors.textSecondary,
  },
});
