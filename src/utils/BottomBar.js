import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useNavigation } from '@react-navigation/native';
import { fonts } from './fontsconfig';

const BottomBar = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={() => navigation.navigate('Home')}>
        <Icon name="home" size={28} color="#fff" />
        <Text style={styles.label}>Home</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={() => navigation.navigate('RecommendedPosts')}>
        <Icon name="search" size={28} color="#fff" />
        <Text style={styles.label}>Search</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={() => navigation.navigate('CreatePost')}>
        <Icon name="add-box" size={28} color="#fff" />
        <Text style={styles.label}>Add</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} activeOpacity={0.7} onPress={() => navigation.navigate('Profile')}>
        <Icon name="person" size={28} color="#fff" />
        <Text style={styles.label}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    backgroundColor: '#16213e',
    borderTopWidth: 1,
    borderTopColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
  },
  button: {
    alignItems: 'center',
  },
  label: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 2,
    fontFamily:fonts.medium
  },
});

export default BottomBar;
