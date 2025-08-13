import React, { useState, useEffect, useContext } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  SafeAreaView,
  FlatList
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../context/AuthContext';
import { fonts } from '../utils/fontsconfig';

const ProfileScreen = ({ navigation }) => {
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('posts');

  const { user, logout } = useContext(AuthContext);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const token = user?.refreshToken;
      const response = await fetch('https://dummyjson.com/user/me', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch profile');
      }

      const data = await response.json();
      setProfile(data);
      fetchUserPosts(data.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchUserPosts = async (userId) => {
    try {
      const response = await fetch(`https://dummyjson.com/users/${userId}/posts`);
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      const data = await response.json();
      setPosts(data.posts);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.errorContainer}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchProfile}>
          <Text style={styles.retryButtonText}>Try Again</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const renderPostItem = ({ item }) => (
    <View style={styles.postItem}>
      <Text style={styles.postTitle}>{item.title}</Text>
      <Text style={styles.postBody}>{item.body}</Text>
      <View style={styles.postStats}>
        <View style={styles.postStat}>
          <Icon name="favorite" size={16} color="#FF5252" />
          <Text style={styles.postStatText}>{item.reactions.likes}</Text>
        </View>
        <View style={styles.postStat}>
          <Icon name="comment" size={16} color="#6200EE" />
          <Text style={styles.postStatText}>{item.comments?.length || 0}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarRow}>
            <View style={styles.avatarContainer}>
              {profile.image ? (
                <Image source={{ uri: profile.image }} style={styles.avatar} />
              ) : (
                <View style={styles.avatarPlaceholder}>
                  <Icon name="person" size={48} color="#fff" />
                </View>
              )}
            </View>

            <View style={styles.nameSection}>
              <Text style={styles.name}>
                {profile.firstName} {profile.lastName}
              </Text>
              <Text style={styles.username}>@{profile.username}</Text>
              <Text style={styles.bioText}>{profile.company?.title || 'No bio yet'}</Text>
            </View>

            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutButton} onPress={logout}>
              <Icon name="logout" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'about' && styles.activeTab]}
            onPress={() => setActiveTab('about')}
          >
            <Text style={styles.tabText}>About</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tabButton, activeTab === 'posts' && styles.activeTab]}
            onPress={() => setActiveTab('posts')}
          >
            <Text style={styles.tabText}>Posts</Text>
          </TouchableOpacity>
        </View>

        {/* About Tab */}
        {activeTab === 'about' && (
          <View style={styles.infoSection}>
            <InfoItem icon="email" label="Email" value={profile.email} />
            <InfoItem icon="phone" label="Phone" value={profile.phone} />
            <InfoItem icon="work" label="Job" value={profile.company?.title || 'Not specified'} />
            <InfoItem icon="school" label="University" value={profile.university || 'Not specified'} />
            <InfoItem icon="location-on" label="Location"
              value={`${profile.address.city}, ${profile.address.country}`} />
          </View>
        )}

        {/* Posts Tab */}
        {activeTab === 'posts' && (
          <View style={styles.postsContainer}>
            {posts.length > 0 ? (
              <FlatList
                data={posts}
                renderItem={renderPostItem}
                keyExtractor={item => item.id.toString()}
                scrollEnabled={false}
              />
            ) : (
              <Text style={styles.noPostsText}>No posts yet</Text>
            )}
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
};

const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoItem}>
    <View style={styles.infoIcon}>
      <Icon name={icon} size={20} color="#6200EE" />
    </View>
    <View style={styles.infoContent}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1a1a2e' },
  scrollContent: { paddingBottom: 32 },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#1a1a2e' },
  errorContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#1a1a2e' },
  errorText: { color: '#FF5252', fontSize: 16, marginVertical: 16, textAlign: 'center', fontFamily: fonts.normal },
  retryButton: { backgroundColor: '#6200EE', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 8 },
  retryButtonText: { color: '#fff', fontFamily: fonts.normal },

  profileHeader: { padding: 16, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8, margin: 16 },
  avatarRow: { flexDirection: 'row', alignItems: 'center' },
  avatarContainer: { marginRight: 16 },
  avatar: { width: 70, height: 70, borderRadius: 35 },
  avatarPlaceholder: { width: 70, height: 70, borderRadius: 35, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  nameSection: { flex: 1 },
  name: { fontSize: 18, color: '#fff', fontFamily: fonts.medium },
  username: { fontSize: 14, color: 'rgba(255,255,255,0.7)', fontFamily: fonts.normal },
  bioText: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontFamily: fonts.normal, marginTop: 4 },
  logoutButton: { padding: 8, backgroundColor: '#FF5252', borderRadius: 6 },

  tabsContainer: { flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.1)', marginHorizontal: 16, marginTop: 8 },
  tabButton: { flex: 1, paddingVertical: 10, alignItems: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#6200EE' },
  tabText: { color: '#fff', fontFamily: fonts.medium },

  infoSection: { padding: 16 },
  infoItem: { flexDirection: 'row', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.05)' },
  infoIcon: { width: 40, justifyContent: 'center', alignItems: 'center' },
  infoContent: { flex: 1 },
  infoLabel: { fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 4, fontFamily: fonts.normal },
  infoValue: { fontSize: 16, color: '#fff', fontFamily: fonts.medium },

  postsContainer: { padding: 16 },
  postItem: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: 16, marginBottom: 12 },
  postTitle: { color: '#fff', fontSize: 16, marginBottom: 8, fontFamily: fonts.medium },
  postBody: { color: 'rgba(255,255,255,0.8)', fontSize: 14, marginBottom: 12, lineHeight: 20, fontFamily: fonts.normal },
  postStats: { flexDirection: 'row', alignItems: 'center' },
  postStat: { flexDirection: 'row', alignItems: 'center', marginRight: 16 },
  postStatText: { color: 'rgba(255,255,255,0.7)', marginLeft: 4, fontSize: 14, fontFamily: fonts.normal },
  noPostsText: { color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 24, fontFamily: fonts.normal }
});

export default ProfileScreen;
