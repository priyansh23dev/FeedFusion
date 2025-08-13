// src/screens/LoginScreen.js
import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { Formik } from 'formik';
import { loginValidationSchema } from '../hooks/validationSchema';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { fonts } from '../utils/fontsconfig';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [secureText, setSecureText] = useState(true);

  const handleLogin = async (values) => {
    setLoading(true);
    setApiError('');
    try {
      await login(values.username, values.password);
    } catch (err) {
      setApiError(err.message || 'Login failed. Please check your credentials.');
    }
    setLoading(false);
  };

  return (
    <LinearGradient
      colors={['#1a1a2e', '#16213e']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <View style={styles.content}>
            <View style={styles.header}>
              <Text style={styles.title}>Welcome Back</Text>
              <Text style={styles.subtitle}>Sign in to continue</Text>
            </View>

            <Formik
              initialValues={{ username: '', password: '' }}
              validationSchema={loginValidationSchema}
              onSubmit={handleLogin}
            >
              {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
                <>
                  <View style={styles.inputContainer}>
                    <Icon name="person" size={20} color="#888" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Username"
                      placeholderTextColor="#888"
                      value={values.username}
                      onChangeText={handleChange('username')}
                      onBlur={handleBlur('username')}
                      autoCapitalize="none"
                    />
                  </View>
                  {touched.username && errors.username && (
                    <Text style={styles.error}>
                      <Icon name="error-outline" size={14} color="#FF5252" /> {errors.username}
                    </Text>
                  )}

                  <View style={styles.inputContainer}>
                    <Icon name="lock" size={20} color="#888" style={styles.inputIcon} />
                    <TextInput
                      style={styles.input}
                      placeholder="Password"
                      placeholderTextColor="#888"
                      secureTextEntry={secureText}
                      value={values.password}
                      onChangeText={handleChange('password')}
                      onBlur={handleBlur('password')}
                    />
                    <TouchableOpacity 
                      style={styles.eyeIcon} 
                      onPress={() => setSecureText(!secureText)}
                    >
                      <Icon 
                        name={secureText ? "visibility-off" : "visibility"} 
                        size={20} 
                        color="#888" 
                      />
                    </TouchableOpacity>
                  </View>
                  {touched.password && errors.password && (
                    <Text style={styles.error}>
                      <Icon name="error-outline" size={14} color="#FF5252" /> {errors.password}
                    </Text>
                  )}

                  {apiError && (
                    <View style={styles.apiErrorContainer}>
                      <Icon name="warning" size={16} color="#FF5252" />
                      <Text style={styles.apiError}>{apiError}</Text>
                    </View>
                  )}

                  <TouchableOpacity 
                    style={styles.loginButton} 
                    onPress={handleSubmit} 
                    disabled={loading}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text style={styles.loginButtonText}>Login</Text>
                    )}
                  </TouchableOpacity>

                </>
              )}
            </Formik>

  
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: 32,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily:fonts.normal,
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily:fonts.normal,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginTop: 20,
    fontFamily:fonts.normal,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: 56,
    color: '#fff',
    fontSize: 16,
    fontFamily:fonts.normal,
  },
  eyeIcon: {
    padding: 10,
  },
  error: {
    color: '#FF5252',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 8,
    marginBottom: 8,
    fontFamily:fonts.normal,
    
  },
  apiErrorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 82, 82, 0.1)',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  apiError: {
    color: '#FF5252',
    fontSize: 14,
    marginLeft: 8,
    fontFamily:fonts.normal,
  },
  loginButton: {
    backgroundColor: '#6200EE',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
    fontFamily:fonts.normal,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,

    fontFamily:fonts.medium,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginTop: 12,
  },
  forgotPasswordText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 14,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  footerLink: {
    color: '#6200EE',
    fontWeight: 'bold',
  },
});