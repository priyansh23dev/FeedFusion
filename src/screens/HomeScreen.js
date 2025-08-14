import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';

import Icon from 'react-native-vector-icons/MaterialIcons';
import { useGetPostsQuery } from '../store/postApi';
import { fonts } from '../utils/fontsconfig';
import BottomBar from '../utils/BottomBar';

const HomeScreen = ({ navigation }) => {
  const [page, setPage] = useState(1);
  const limit = 10;
  
  const { 
    data: postsData, 
    isLoading, 
    isFetching, 
    refetch 
  } = useGetPostsQuery({ limit, skip: (page - 1) * limit });

  const posts = postsData?.posts || [];
  const total = postsData?.total || 0;
  const canLoadMore = posts.length < total;

  const handleRefresh = useCallback(() => {
    refetch();
    setPage(1);
  }, [refetch]);

  const loadMore = useCallback(() => {
    if (canLoadMore && !isFetching) {
      setPage(prev => prev + 1);
    }
  }, [canLoadMore, isFetching]);

  const renderPost = useCallback(({ item }) => (
    <TouchableOpacity 
      style={styles.postCard}
      onPress={() => navigation.navigate('PostDetail', { postId: item.id })}
      activeOpacity={0.8}
    >
      <View style={styles.postHeader}>
        <Image
          source={{ uri: `https://i.pravatar.cc/150?img=${item.userId}` }}
          style={styles.avatar}
        />
        <Text style={styles.username}>User {item.userId}</Text>
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body} numberOfLines={3}>
        {item.body}
      </Text>
      <View style={styles.reactionContainer}>
        <View style={styles.reactionItem}>
          <Icon name="thumb-up" size={16} color="#4CAF50" />
          <Text style={styles.reactionCount}>{item.reactions.likes || 0}</Text>
        </View>
        <View style={styles.reactionItem}>
          <Icon name="comment" size={16} color="#2196F3" />
          <Text style={styles.reactionCount}>{Math.floor(Math.random() * 50)}</Text>
        </View>
        <View style={styles.reactionItem}>
          <Icon name="tag" size={16} color="#9C27B0" />
          <Text style={styles.reactionCount}>{item.tags?.length || 0}</Text>
        </View>
      </View>
    </TouchableOpacity>
  ), [navigation]);

  const keyExtractor = useCallback(item => item.id.toString(), []);

  const refreshControl = useMemo(() => (
    <RefreshControl
      refreshing={isFetching}
      onRefresh={handleRefresh}
      colors={['#fff']}
      tintColor="#fff"
    />
  ), [isFetching, handleRefresh]);

  const listFooterComponent = useMemo(() => (
    (isLoading || isFetching) ? <ActivityIndicator size="small" color="#BB86FC" /> : null
  ), [isLoading, isFetching]);

  const listHeaderComponent = useMemo(() => (
    <Text style={styles.feedTitle}>Latest Posts</Text>
  ), []);

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={keyExtractor}
        onEndReached={canLoadMore ? loadMore : null}
        onEndReachedThreshold={0.5}
        refreshControl={refreshControl}
        ListFooterComponent={listFooterComponent}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={listHeaderComponent}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={21}
        removeClippedSubviews={true}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  feedTitle: {
    fontSize: 22,
    color: '#FFFFFF',
    marginVertical: 16,
    marginLeft: 8,
    fontFamily: fonts.medium
  },
  postCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
    borderWidth: 1,
    borderColor: '#BB86FC',
  },
  username: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E1E1E1',
    fontFamily: fonts.medium
  },
  title: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    fontFamily: fonts.medium
  },
  body: {
    fontSize: 14,
    color: '#B0B0B0',
    marginBottom: 12,
    lineHeight: 20,
    fontFamily: fonts.medium
  },
  reactionContainer: {
    flexDirection: 'row',
  },
  reactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  reactionCount: {
    marginLeft: 4,
    fontSize: 14,
    color: '#B0B0B0',
    fontFamily: fonts.medium
  },
});

export default React.memo(HomeScreen);