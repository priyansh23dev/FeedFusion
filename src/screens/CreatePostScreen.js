// src/screens/CreatePostScreen.js
import React, { useState, useRef } from 'react';
import { 
  View, 
  ScrollView, 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  Image,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PostComposer from '../components/PostComposer';
import FormattingToolbar from '../components/FormattingToolbar';
import { simulateImageUpload } from '../utils/imageUpload';
import LinearGradient from 'react-native-linear-gradient';
import BottomBar from '../utils/BottomBar';

const CreatePostScreen = ({ navigation }) => {
  const [richText, setRichText] = useState('');
  const [image, setImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const composerRef = useRef();

  const handleFormat = (action) => {
    // Implement rich text formatting logic
    console.log('Format action:', action);
  };

  const handleImageUpload = async () => {
    setIsUploading(true);
    try {
      const result = await simulateImageUpload('fake-image-uri');
      if (result.success) {
        setImage(result.imageUrl);
      }
    } catch (error) {
      console.error('Image upload error:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (post) => {
    console.log('Post submitted:', { ...post, richText, image });
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <PostComposer ref={composerRef} onSubmit={handleSubmit} />
          
          {/* {image && (
            <View style={styles.imagePreviewContainer}>
              <Image 
                source={{ uri: image }} 
                style={styles.imagePreview} 
                resizeMode="cover"
              />
              <TouchableOpacity 
                style={styles.removeImageButton}
                onPress={() => setImage(null)}
              >
                <Icon name="close" size={20} color="#fff" />
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity 
            style={styles.imageButton}
            onPress={handleImageUpload}
            disabled={isUploading}
          >
            {isUploading ? (
              <ActivityIndicator size="small" color="#6200EE" />
            ) : (
              <>
                <Icon name="image" size={24} color="#6200EE" />
                <Text style={styles.imageButtonText}>
                  {image ? 'Change Image' : 'Add Image'}
                </Text>
              </>
            )} */}
          {/* </TouchableOpacity> */}
        </ScrollView>

        {/* <FormattingToolbar onFormat={handleFormat} /> */}
      </SafeAreaView>

    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 80,
  },
  imageButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderWidth: 1,
    borderColor: '#6200EE',
    borderRadius: 10,
    marginTop: 10,
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  imageButtonText: {
    color: '#6200EE',
    marginLeft: 10,
    fontWeight: '600',
  },
  imagePreviewContainer: {
    marginTop: 20,
    borderRadius: 10,
    overflow: 'hidden',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    borderRadius: 15,
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CreatePostScreen;