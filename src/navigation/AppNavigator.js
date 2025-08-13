// src/navigation/AppNavigator.js
import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HeaderBackButton } from '@react-navigation/elements';
import { ActivityIndicator, Platform, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { AuthContext } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import PostDetailScreen from '../screens/PostDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import CreatePostScreen from '../screens/CreatePostScreen';
import RecommendedPostsScreen from '../screens/RecommendedPostsScreen';
import { fonts } from '../utils/fontsconfig';
import PostAnalyticsDashboard from '../screens/PostAnalyticsDashboard';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const CustomHeaderBackButton = (props) => (
  <HeaderBackButton
    {...props}
    tintColor="#fff"
    style={styles.backButton}
  />
);

const AfterLoginNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;
          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Recommended') {
            iconName = focused ? 'star' : 'star-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Create') {
            iconName = focused ? 'add-circle' : 'add-circle-outline';
          } else if (route.name === 'Analytics') { 
            iconName = focused ? 'analytics' : 'analytics';
          }
          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#BB86FC',
        tabBarInactiveTintColor: '#B0B0B0',
        tabBarStyle: {
          backgroundColor: '#16213e',
          borderTopWidth: 0,
          paddingBottom: Platform.OS === 'ios' ? 20 : 5,
          height: Platform.OS === 'ios' ? 80 : 60,
        },
        tabBarLabelStyle: {
          fontFamily: 'Montserrat-Medium',
          fontSize: 12,
          marginBottom: Platform.OS === 'ios' ? 0 : 5,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeStackScreen}
        options={{ title: 'Home' }}
      />
      <Tab.Screen 
        name="Recommended" 
        component={RecommendedStackScreen}
        options={{ title: 'Recommended' }}
      />
      <Tab.Screen 
        name="Create" 
        component={CreatePostStackScreen}
        options={{ title: 'Create' }}
      />
      <Tab.Screen name="Analytics" component={AnalyticsStackScreen} options={{ title: 'Analytics' }} /> 

      <Tab.Screen 
        name="Profile" 
        component={ProfileStackScreen}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
};

const ProfileStackScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#fff',
        // headerLeft: (props) => {
        //   if (navigation.canGoBack()) {
        //     return <CustomHeaderBackButton {...props} />;
        //   }
        //   return null;
        // },
        headerBackTitleVisible: false,
        cardStyle: { backgroundColor: '#1a1a2e' },
      })}
    >
      <Stack.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: 'Profile',
          headerTitleAlign: 'center',
          headerTitleStyle:{
            fontFamily:fonts.medium
          }
        }}
      />
      {/* <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{
          headerShown: true,
          title: 'Post Details',
          headerTitleAlign: 'center',
        }}
      /> */}
    </Stack.Navigator>
  );
};
const AnalyticsStackScreen = () => { // ✅ New Stack for Analytics
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: { fontFamily: fonts.medium, color: '#fff' },
        cardStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Stack.Screen
        name="AnalyticsDashboard"
        component={PostAnalyticsDashboard}
        options={{
          title: 'Analytics Dashboard',
          headerShown: true,
        }}
      />
    </Stack.Navigator>
  );
};


const CreatePostStackScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#fff',
        // headerLeft: (props) => {
        //   if (navigation.canGoBack()) {
        //     return <CustomHeaderBackButton {...props} />;
        //   }
        //   return null;
        // },
        headerBackTitleVisible: false,
        cardStyle: { backgroundColor: '#1a1a2e' },
      })}
    >
      <Stack.Screen 
        name="CreatePost" 
        component={CreatePostScreen}
        options={{
          headerShown: true,
          title: 'Create Post',
          headerTitleAlign: 'center',
        }}
      />
      {/* <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{
          headerShown: true,
          title: 'Post Details',
          headerTitleAlign: 'center',
        }}
      /> */}
    </Stack.Navigator>
  );
};

const RecommendedStackScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#fff',
        // headerLeft: (props) => {
        //   if (navigation.canGoBack()) {
        //     return <CustomHeaderBackButton {...props} />;
        //   }
        //   return null;
        // },
        headerBackTitleVisible: false,
        cardStyle: { backgroundColor: '#1a1a2e' },
      })}
    >
      <Stack.Screen 
        name="RecommendedPostsScreen" 
        component={RecommendedPostsScreen}
        options={{
          headerShown: true,
          title: 'Recommended Posts',
          headerTitleAlign: 'center',
        }}
      />
        <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{
          headerShown: true,
          title: 'Post Details',
          headerTitleAlign: 'center',
        }}
      />
      {/* <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{
          headerShown: true,
          title: 'Post Details',
          headerTitleAlign: 'center',
        }}
      /> */}
    </Stack.Navigator>
  );
};

const HomeStackScreen = () => {
  return (
    <Stack.Navigator
      screenOptions={({ navigation }) => ({
        headerStyle: styles.header,
        headerTitleStyle: styles.headerTitle,
        headerTintColor: '#fff',
        headerLeft: (props) => {
          if (navigation.canGoBack()) {
            return <CustomHeaderBackButton {...props} />;
          }
          return null;
        },
        headerBackTitleVisible: false,
        cardStyle: { backgroundColor: '#1a1a2e' },
      })}
    >
      <Stack.Screen 
        name="HomeMain" 
        component={HomeScreen}
        options={{
          headerShown: true,
          title: 'Posts',
          headerTitleAlign: 'center',
        }}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{
          headerShown: true,
          title: 'Post Details',
          headerTitleAlign: 'center',
        }}
      />
    </Stack.Navigator>
  );
};

export default function AppNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <SafeAreaProvider>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#BB86FC" />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            cardStyle: { backgroundColor: '#1a1a2e' },
          }}
        >
          {user ? (
            <Stack.Screen 
              name="AfterLogin" 
              component={AfterLoginNavigator}
            />
          ) : (
            <Stack.Screen 
              name="Login" 
              component={LoginScreen}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#16213e',
    elevation: 0,
    shadowOpacity: 0,
    borderBottomWidth: 0,
    height: Platform.OS === 'ios' ? 100 : 90,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    fontFamily: 'Montserrat-Medium',
    color: '#fff',
  },
  backButton: {
    marginLeft: Platform.OS === 'ios' ? 8 : 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
});