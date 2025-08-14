import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useSelector, useDispatch } from 'react-redux';
import { addComment, deleteComment, fetchComments, setEditingComment, updateComment } from '../store/slices/commentSlice';
import { fonts } from '../utils/fontsconfig';
// import {
//   fetchComments,
//   addComment,
//   updateComment,
//   deleteComment,
//   setEditingComment,
// } from '../redux/commentsSlice';



const PostDetailScreen = ({ route, navigation }) => {
  const { postId } = route.params;
  const [post, setPost] = useState(null);
  const [loadingPost, setLoadingPost] = useState(true);
  const [error, setError] = useState(null);
  const [newComment, setNewComment] = useState('');
  const [showCommentInput, setShowCommentInput] = useState(false);

  // Redux state and dispatch
  const { comments, status, editingCommentId } = useSelector(state => state.comments);
  const dispatch = useDispatch();

  // Find the comment being edited
  const editingComment = comments.find(c => c.id === editingCommentId);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoadingPost(true);
        const postResponse = await fetch(`https://dummyjson.com/posts/${postId}`);
        const postData = await postResponse.json();
        setPost(postData);
      } catch (err) {
        setError(err.message || 'Failed to load post');
      } finally {
        setLoadingPost(false);
      }
    };
    
    fetchPost();
    dispatch(fetchComments(postId));
  }, [postId, dispatch]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      await dispatch(addComment({ postId, body: newComment })).unwrap();
      setNewComment('');
      setShowCommentInput(false);
    } catch (err) {
      Alert.alert('Error', 'Failed to add comment');
    }
  };

  const handleUpdateComment = async () => {
    if (!newComment.trim()) return;
    try {
      await dispatch(updateComment({ 
        commentId: editingCommentId, 
        body: newComment 
      })).unwrap();
      setNewComment('');
      setShowCommentInput(false);
    } catch (err) {
      Alert.alert('Error', 'Failed to update comment');
    }
  };

  const handleDeleteComment = (commentId) => {
    Alert.alert(
      'Delete Comment',
      'Are you sure you want to delete this comment?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => dispatch(deleteComment(commentId))
        },
      ]
    );
  };

  const startEditing = (comment) => {
    dispatch(setEditingComment(comment.id));
    setNewComment(comment.body);
    setShowCommentInput(true);
  };

  if (loadingPost || status === 'loading') {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.errorContainer]}>
        <Icon name="error-outline" size={48} color="#FF5252" />
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity 
          style={styles.retryButton} 
          onPress={() => navigation.replace('PostDetail', { postId })}
        >
          <Text style={styles.retryButtonText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView 
          style={styles.scrollContainer}
          contentContainerStyle={styles.contentContainer}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.postContainer}>
            <View style={styles.postHeader}>
              <Image 
                source={{ uri: `https://i.pravatar.cc/150?img=${post.userId}` }} 
                style={styles.avatar} 
              />
              <View style={styles.userInfo}>
                <Text style={styles.username}>User {post.userId}</Text>
                <Text style={styles.postTime}>2 hours ago</Text>
              </View>
            </View>
            
            <Text style={styles.title}>{post.title}</Text>
            <Text style={styles.body}>{post.body}</Text>
            
            <View style={styles.reactionContainer}>
              <TouchableOpacity style={styles.reactionItem}>
                <Ionicons name="heart-outline" size={22} color="#FF5252" />
                <Text style={styles.reactionCount}>{post.reactions?.likes || 0}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.reactionItem}
                onPress={() => setShowCommentInput(true)}
              >
                <Ionicons name="chatbubble-outline" size={22} color="#2196F3" />
                <Text style={styles.reactionCount}>{comments.length}</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.reactionItem}>
                <Ionicons name="share-outline" size={22} color="#9E9E9E" />
              </TouchableOpacity>
            </View>
          </View>

 

          <View style={styles.commentsHeader}>
            <Text style={styles.commentsTitle}>Comments ({comments.length})</Text>
            <TouchableOpacity 
              style={styles.addCommentButton}
              onPress={() => {
                dispatch(setEditingComment(null));
                setNewComment('');
                setShowCommentInput(true);
              }}
            >
              <Ionicons name="add" size={24} color="#6200EE" />
            </TouchableOpacity>
          </View>

          {comments.length > 0 ? (
            comments.map((comment) => (
              <View key={comment.id} style={styles.commentCard}>
                <View style={styles.commentHeader}>
                  <Image 
                    source={{ uri: `https://i.pravatar.cc/150?img=${comment.user?.id || 99}` }} 
                    style={styles.commentAvatar} 
                  />
                  <View style={styles.commentUserInfo}>
                    <Text style={styles.commentUser}>{comment.user?.username || 'User 99'}</Text>
                    <Text style={styles.commentTime}>30 mins ago</Text>
                  </View>
                  <View style={styles.commentActions}>
                    <TouchableOpacity onPress={() => startEditing(comment)}>
                      <Ionicons name="create-outline" size={20} color="#888" style={styles.commentActionIcon} />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => handleDeleteComment(comment.id)}>
                      <Ionicons name="trash-outline" size={20} color="#FF5252" style={styles.commentActionIcon} />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.commentBody}>{comment.body}</Text>
              </View>
            ))
          ) : (
            <View style={styles.noComments}>
              <Ionicons name="chatbubble-outline" size={32} color="#888" />
              <Text style={styles.noCommentsText}>No comments yet</Text>
              <TouchableOpacity 
                style={styles.addFirstCommentButton}
                onPress={() => {
                  dispatch(setEditingComment(null));
                  setNewComment('');
                  setShowCommentInput(true);
                }}
              >
                <Text style={styles.addFirstCommentText}>Add first comment</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>

        {showCommentInput && (
          <View style={styles.commentInputContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder={editingCommentId ? "Edit your comment..." : "Write a comment..."}
              placeholderTextColor="#888"
              value={newComment}
              onChangeText={setNewComment}
              multiline
              autoFocus
            />
            <TouchableOpacity 
              style={styles.sendButton}
              onPress={editingCommentId ? handleUpdateComment : handleAddComment}
              disabled={status === 'loading' || !newComment.trim()}
            >
              {status === 'loading' ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Ionicons 
                  name="arrow-up-circle" 
                  size={34} 
                  color={newComment.trim() ? "#6200EE" : "#888"} 
                />
              )}
            </TouchableOpacity>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// Add these new styles to your existing StyleSheet
const styles = StyleSheet.create({
  commentActions: {
    flexDirection: 'row',
  },
  commentActionIcon: {
    marginLeft: 12,
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  scrollContainer: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: '#FF5252',
    fontSize: 16,
    marginVertical: 16,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  postContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  userInfo: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    color: '#fff',
    fontFamily:fonts.normal
  },
  postTime: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 2,
    fontFamily:fonts.normal
  },
  title: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 12,
    fontFamily:fonts.medium
  },
  body: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 24,
    marginBottom: 16,
    fontFamily:fonts.medium

  },
  reactionContainer: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 12,
    justifyContent: 'space-around',
  },
  reactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  reactionCount: {
    marginLeft: 6,
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  commentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  commentsTitle: {
    fontSize: 18,

    color: '#fff',
    fontFamily:fonts.medium
  },
  addCommentButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily:fonts.medium
  },
  commentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 12,
  },
  commentUserInfo: {
    flex: 1,
  },
  commentUser: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  commentTime: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    marginTop: 2,
  },
  commentBody: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 20,
    marginLeft: 48,
  },
  noComments: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  noCommentsText: {
    color: '#888',
    fontSize: 16,
    marginTop: 8,
    marginBottom: 16,
  },
  addFirstCommentButton: {
    backgroundColor: '#6200EE',
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addFirstCommentText: {
    color: '#fff',
    fontWeight: '500',
  },
  commentInputContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#1a1a2e',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  commentInput: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    color: '#fff',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxHeight: 120,
    marginRight: 10,
  },
  sendButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default PostDetailScreen;