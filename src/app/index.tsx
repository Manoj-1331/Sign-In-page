// App.js
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet, Pressable
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [email, setEmail] = useState('elementary221b@gmail.co');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <View style={styles.logoRow}>
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        <View style={styles.logoRow}>
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>

      <Text style={styles.title}>Sign In</Text>
      <Text style={styles.subtitle}>
        Let’s experience the joy of telecare AI.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email Address</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.icon}>✉</Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="Enter email"
            placeholderTextColor="#999"
          />
        </View>

        <Text style={[styles.label, { marginTop: 18 }]}>Password</Text>

        <View style={styles.passwordContainer}>
          <Text style={styles.icon}>🔒</Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
            placeholder="Enter your password..."
            placeholderTextColor="#999"
          />

          <Text style={styles.eye}>👁️‍🗨️</Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Sign In →</Text>
        </TouchableOpacity>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialText}>f</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialText}>G</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.socialBtn}>
            <Text style={styles.socialText}>🅾</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.bottomText}>
          Don’t have an account?{' '}
          <Text style={styles.greenText}>Sign Up.</Text>
        </Text>

        <Text style={styles.greenText}>Forgot your password?</Text>
      </View>
    </SafeAreaView>
  );
}

const GREEN = '#8AD10F';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },

  logoContainer: {
    marginBottom: 20,
  },

  logoRow: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  dot: {
    width: 18,
    height: 18,
    backgroundColor: GREEN,
    borderRadius: 9,
    margin: 2,
  },

  title: {
    fontSize: 40,
    fontWeight: '700',
    color: '#222',
  },

  subtitle: {
    fontSize: 15,
    color: '#777',
    marginTop: 10,
    marginBottom: 35,
  },

  form: {
    width: '100%',
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#B7E56C',
    borderRadius: 18,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    height: 58,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    height: 58,
  },

  icon: {
    fontSize: 18,
    marginRight: 10,
    color: '#666',
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: '#222',
  },

  eye: {
    fontSize: 18,
    color: '#999',
  },

  button: {
    backgroundColor: GREEN,
    height: 58,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },

  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },

  socialBtn: {
    width: 58,
    height: 58,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
    backgroundColor: '#fff',
  },

  socialText: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
  },

  bottomText: {
    textAlign: 'center',
    color: '#555',
    marginTop: 30,
    fontSize: 15,
  },

  greenText: {
    textAlign: 'center',
    color: GREEN,
    fontWeight: '600',
    marginTop: 8,
  },
});


