import React, { useState, useEffect, useContext } from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, Dimensions } from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { Card } from 'react-native-paper';
import { AuthContext } from '../context/AuthContext';
import { fonts } from '../utils/fontsconfig';

const PostAnalyticsDashboard = () => {
  const [posts, setPosts] = useState([]);
  const {user} = useContext(AuthContext);
  const userId = user?.id
  const [commentsData, setCommentsData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Fetch user posts
        const postsResponse = await fetch(`https://dummyjson.com/users/${userId}/posts`);
        const postsJson = await postsResponse.json();
        setPosts(postsJson.posts);

        // Fetch comments for each post
        const commentsPromises = postsJson.posts.map(post => 
          fetch(`https://dummyjson.com/comments/post/${post.id}`).then(res => res.json())
        );

        const commentsResults = await Promise.all(commentsPromises);
        const commentsMap = {};
        commentsResults.forEach((result, index) => {
          commentsMap[postsJson.posts[index].id] = result.comments || [];
        });
        setCommentsData(commentsMap);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6200EE" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Error: {error}</Text>
      </View>
    );
  }

  if (posts.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No posts found for this user</Text>
      </View>
    );
  }

  // Prepare data for charts
  const postTitles = posts.map(post => post.title.substring(0, 15) + '...');
  const likesData = posts.map(post => post.reactions?.likes || 0);
  const dislikesData = posts.map(post => post.reactions?.dislikes || 0);
  const commentsCountData = posts.map(post => commentsData[post.id]?.length || 0);

  // Calculate engagement rate (likes + comments per post)
  const engagementData = posts.map((post, index) => {
    return (post.reactions?.likes || 0) + (commentsData[post.id]?.length || 0);
  });

  // Calculate total metrics
  const totalLikes = likesData.reduce((a, b) => a + b, 0);
  const totalDislikes = dislikesData.reduce((a, b) => a + b, 0);
  const totalComments = commentsCountData.reduce((a, b) => a + b, 0);
  const totalEngagement = engagementData.reduce((a, b) => a + b, 0);

  // Chart configuration
  const chartConfig = {
    backgroundColor: '#1e1e1e',
    backgroundGradientFrom: '#1e1e1e',
    backgroundGradientTo: '#1e1e1e',
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(98, 0, 238, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
    style: {
      borderRadius: 16
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: '#BB86FC'
    }
  };

  const screenWidth = Dimensions.get('window').width - 32;

  return (
    <ScrollView style={styles.container}>
      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Total Posts</Text>
          <Text style={styles.cardValue}>{posts.length}</Text>
        </Card>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Total Likes</Text>
          <Text style={styles.cardValue}>{totalLikes}</Text>
        </Card>
        <Card style={styles.card}>
          <Text style={styles.cardTitle}>Total Comments</Text>
          <Text style={styles.cardValue}>{totalComments}</Text>
        </Card>
      </View>

      {/* Likes vs Dislikes Bar Chart */}
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>Likes vs Dislikes by Post</Text>
        <BarChart
          data={{
            labels: postTitles,
            datasets: [
              {
                data: likesData,
                color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`, // Green for likes
              },
              {
                data: dislikesData,
                color: (opacity = 1) => `rgba(244, 67, 54, ${opacity})`, // Red for dislikes
              }
            ],
          }}
          width={screenWidth}
          height={300}
          chartConfig={chartConfig}
          verticalLabelRotation={30}
          fromZero
          style={styles.chart}
        />
      </Card>

      {/* Comments Chart */}
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>Comments by Post</Text>
        <LineChart
          data={{
            labels: postTitles,
            datasets: [{
              data: commentsCountData,
              color: (opacity = 1) => `rgba(33, 150, 243, ${opacity})`, // Blue for comments
            }]
          }}
          width={screenWidth}
          height={300}
          chartConfig={chartConfig}
          bezier
          style={styles.chart}
        />
      </Card>

      {/* Engagement Pie Chart */}
      <Card style={styles.chartCard}>
        <Text style={styles.chartTitle}>Engagement Distribution</Text>
        <PieChart
          data={posts.map((post, index) => ({
            name: post.title.substring(0, 10) + '...',
            population: engagementData[index],
            color: `#${Math.floor(Math.random()*16777215).toString(16)}`,
            legendFontColor: '#fff',
            legendFontSize: 12
          }))}
          width={screenWidth}
          height={200}
          chartConfig={chartConfig}
          accessor="population"
          backgroundColor="transparent"
          paddingLeft="15"
          absolute
          style={styles.chart}
        />
      </Card>

      {/* Post Details List */}
      <Card style={styles.detailsCard}>
        <Text style={styles.detailsTitle}>Post Performance Details</Text>
        {posts.map((post, index) => (
          <View key={post.id} style={styles.postItem}>
            <Text style={styles.postTitle}>{post.title}</Text>
            <View style={styles.metricsContainer}>
              <View style={styles.metricItem}>
                <Text style={[styles.metricValue, styles.likes]}>{likesData[index]}</Text>
                <Text style={styles.metricLabel}>Likes</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={[styles.metricValue, styles.dislikes]}>{dislikesData[index]}</Text>
                <Text style={styles.metricLabel}>Dislikes</Text>
              </View>
              <View style={styles.metricItem}>
                <Text style={[styles.metricValue, styles.comments]}>{commentsCountData[index]}</Text>
                <Text style={styles.metricLabel}>Comments</Text>
              </View>
            </View>
          </View>
        ))}
      </Card>
    </ScrollView>
  );
};

export default PostAnalyticsDashboard



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212',
  },
  errorText: {
    color: '#FF5252',
    fontSize: 18,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    backgroundColor: '#1a1a2e'
  },
  emptyText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontFamily:fonts.medium
  },
  summaryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 16,
    width: '30%',
    alignItems: 'center',
  },
  cardTitle: {
    color: '#BB86FC',
    fontSize: 12,
    marginBottom: 8,
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  chartCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
  },
  chartTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontFamily:fonts.normal,
    marginBottom: 16,
  },
  chart: {
    borderRadius: 8,
  },
  detailsCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 8,
    padding: 16,
  },
  detailsTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 16,
    fontFamily:fonts.medium
  },
  postItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  postTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontFamily:fonts.normal,
    marginBottom: 8,
  },
  metricsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metricItem: {
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  metricLabel: {
    color: '#BB86FC',
    fontSize: 12,
    fontFamily:fonts.normal
  },
  likes: {
    color: '#4CAF50',
    fontFamily:fonts.normal
  },
  dislikes: {
    color: '#F44336',
    fontFamily:fonts.normal
  },
  comments: {
    color: '#2196F3',
    fontFamily:fonts.medium
  },
});

