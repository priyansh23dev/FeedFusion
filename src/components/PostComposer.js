// src/components/PostComposer.js
import React, { useState, useRef, useContext } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  KeyboardAvoidingView, 
  Platform, 
  ActivityIndicator, 
  Alert 
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useAI } from '../hooks/useAI';
import { useNavigation } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';

const PostComposer = () => {
  const navigation = useNavigation();
  const [step, setStep] = useState(1);
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState({
    title: '',
    content: '',
    tags: [],
    userId: user?.id
  });
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { getAISuggestions } = useAI();
  const contentInputRef = useRef();

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleAISuggestion = async () => {
    setShowAISuggestions(true);
    const suggestion = await getAISuggestions(post.content);
    setPost({ ...post, content: `${post.content}\n${suggestion}` });
    contentInputRef.current.focus();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('https://dummyjson.com/posts/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: post.title,
          body: post.content,
          tags: post.tags,
          userId: post.userId
        })
      });

      const result = await response.json();
      
      if (response.ok) {
        Alert.alert('Success', 'Your post has been created!');
        navigation.goBack();
      } else {
        throw new Error(result.message || 'Failed to create post');
      }
    } catch (error) {
      Alert.alert('Error', error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch(step) {
      case 1:
        return (
          <>
            <Text style={styles.label}>Post Title</Text>
            <TextInput
              style={styles.input}
              placeholder="What's your post about?"
              placeholderTextColor="#888"
              value={post.title}
              multiline
              onChangeText={(text) => setPost({...post, title: text})}
            />
          </>
        );
      case 2:
        return (
          <>
            <View style={styles.contentHeader}>
              <Text style={styles.label}>Post Content</Text>
              <TouchableOpacity 
                style={styles.aiButtonContainer}
                onPress={handleAISuggestion}
              >
                <Icon name="auto-awesome" size={20} color="#BB86FC" />
                <Text style={styles.aiButtonText}>AI Suggestions</Text>
              </TouchableOpacity>
            </View>
            <TextInput
              ref={contentInputRef}
              style={[styles.input, styles.contentInput]}
              multiline
              placeholder="Share your thoughts..."
              placeholderTextColor="#888"
              value={post.content}
              onChangeText={(text) => setPost({...post, content: text})}
            />
            {showAISuggestions && (
              <Text style={styles.suggestionText}>AI suggestions added!</Text>
            )}
          </>
        );
      case 3:
        return (
          <>
            <Text style={styles.label}>Add Tags (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="#travel #food #experience"
              placeholderTextColor="#888"
              value={post.tags.join(' ')}
              onChangeText={(text) => setPost({...post, tags: text.split(' ').filter(tag => tag.startsWith('#'))})}
            />
            <Text style={styles.tagHint}>Separate tags with spaces. Use # to start tags.</Text>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.stepIndicator}>
        {[1, 2, 3].map((i) => (
          <View 
            key={i} 
            style={[
              styles.step, 
              i <= step && styles.activeStep,
              i === step && styles.currentStep
            ]}
          />
        ))}
      </View>

      {renderStep()}

      <View style={styles.buttonContainer}>
        {step > 1 && (
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={handleBack}
            disabled={isSubmitting}
          >
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        {step < 3 ? (
          <TouchableOpacity 
            style={[
              styles.nextButton,
              (!post.title || (step === 2 && !post.content)) && styles.disabledButton
            ]} 
            onPress={handleNext}
            disabled={!post.title || (step === 2 && !post.content) || isSubmitting}
          >
            <Text style={styles.buttonText}>Next</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity 
            style={[
              styles.submitButton,
              isSubmitting && styles.disabledButton
            ]} 
            onPress={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Post</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212',
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  step: {
    width: 30,
    height: 5,
    backgroundColor: '#333',
    marginHorizontal: 5,
    borderRadius: 5,
  },
  activeStep: {
    backgroundColor: '#3700B3',
  },
  currentStep: {
    backgroundColor: '#BB86FC',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    color: '#E1E1E1',
  },
  input: {
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
    color: '#E1E1E1',
    backgroundColor: '#1E1E1E',
  },
  contentInput: {
    minHeight: 150,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingBottom: 20,
  },
  backButton: {
    backgroundColor: '#1F1F1F',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  backButtonText: {
    color: '#BB86FC',
    fontWeight: 'bold',
    fontSize: 16,
  },
  nextButton: {
    backgroundColor: '#3700B3',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: '#03DAC6',
    padding: 15,
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  contentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  aiButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#1F1F1F',
  },
  aiButtonText: {
    color: '#BB86FC',
    fontWeight: '600',
    marginLeft: 5,
  },
  suggestionText: {
    color: '#03DAC6',
    fontSize: 12,
    marginTop: -15,
    marginBottom: 20,
    fontStyle: 'italic',
  },
  tagHint: {
    color: '#888',
    fontSize: 12,
    marginTop: -15,
    marginBottom: 20,
  },
});

export default PostComposer;