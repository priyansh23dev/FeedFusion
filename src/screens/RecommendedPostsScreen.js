import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useDispatch, useSelector } from 'react-redux';
import { addToHistory } from '../store/slices/searchHistorySlice';
import { useGetPostsQuery, useSearchPostsQuery } from '../store/postApi';
import { fonts } from '../utils/fontsconfig';

const RecommendedPostsScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const dispatch = useDispatch();
  const searchHistory = useSelector(state => state.searchHistory.history);


  const { 
    data: allPosts, 
    isLoading: isLoadingPosts 
  } = useGetPostsQuery({ limit: 100, skip: 0 });

 
  const { 
    data: searchResults, 
    isFetching: isSearching 
  } = useSearchPostsQuery(searchQuery, { skip: !searchQuery });


  const recommendedPosts = useMemo(() => {
    if (!allPosts?.posts) return [];
    
    return [...allPosts.posts]
      .sort((a, b) => b.reactions.likes - a.reactions.likes)
      .slice(0, 15);
  }, [allPosts]);


  const postsToShow = useMemo(() => (
    searchQuery ? searchResults?.posts || [] : recommendedPosts
  ), [searchQuery, searchResults, recommendedPosts]);


  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        dispatch(addToHistory(searchQuery));
        setShowSearchResults(true);
      } else {
        setShowSearchResults(false);
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [searchQuery, dispatch]);

  // Memoized render item function
  const renderPostItem = useCallback(({ item }) => (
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

  // Memoized search history items
  const historyItems = useMemo(() => (
    searchHistory.slice(0, 5).map((item, index) => (
      <TouchableOpacity 
        key={`${item}-${index}`}
        style={styles.historyItem}
        onPress={() => {
          setSearchQuery(item);
          setShowSearchResults(true);
        }}
      >
        <Text style={styles.historyText}>{item}</Text>
      </TouchableOpacity>
    ))
  ), [searchHistory]);

  // Memoized empty component
  const emptyComponent = useMemo(() => (
    <Text style={styles.emptyText}>
      {searchQuery 
        ? 'No posts found matching your search' 
        : 'No recommendations available'}
    </Text>
  ), [searchQuery]);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#888" style={styles.searchIcon} />
        <TextInput
          placeholder="Search recommended posts..."
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
        />
        {searchQuery ? (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Icon name="close" size={20} color="#888" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Search History */}
      {searchQuery && searchHistory.length > 0 && (
        <View style={styles.historyContainer}>
          <Text style={styles.sectionTitle}>Recent Searches</Text>
          <View style={styles.historyItemsContainer}>
            {historyItems}
          </View>
        </View>
      )}

      {/* Content Title */}
      <Text style={styles.sectionTitle}>
        {searchQuery ? 'Search Results' : 'Recommended For You'}
      </Text>

      {/* Posts List */}
      {isLoadingPosts || isSearching ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : (
        <FlatList
          data={postsToShow}
          renderItem={renderPostItem}
          keyExtractor={keyExtractor}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={emptyComponent}
          initialNumToRender={10}
          maxToRenderPerBatch={10}
          windowSize={21}
          removeClippedSubviews={true}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
    backgroundColor: '#1a1a2e',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 24,
    paddingHorizontal: 16,
    marginVertical: 16,
    elevation: 2,
    fontFamily:fonts.normal
  },
  searchIcon: {
    marginRight: 8,
    color: '#888',
  },
  searchInput: {
    flex: 1,
    height: 48,
    color: '#333',
    fontSize: 16,
    fontFamily:fonts.normal
  },
  historyContainer: {
    marginBottom: 16,
  },
  historyItemsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  historyItem: {
    backgroundColor: '#e0e0e0',
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  historyText: {
    color: '#333',
    fontSize: 12,
    fontFamily:fonts.normal
  },
  sectionTitle: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 12,
    marginLeft: 8,
    fontFamily:fonts.medium
  },
  postCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 1,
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
  },
  username: {
    fontSize: 14,

    color: '#FFFFFF',
    fontFamily:fonts.normal
  },
  title: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
    fontFamily:fonts.medium
  },
  body: {
    fontSize: 14,
    color: '#FFFFFF',
    marginBottom: 12,
    fontFamily:fonts.normal,
    lineHeight: 20,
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
    color: '#FFFFFF',
    fontFamily:fonts.normal
  },
  listContent: {
    paddingBottom: 16,
  },
  loader: {
    marginTop: 40,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#FFFFFF',
    fontFamily:fonts.normal
  },
});

export default React.memo(RecommendedPostsScreen);