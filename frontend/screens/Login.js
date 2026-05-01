import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ImageBackground } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../backend/firebase';
import styles from '../styles/GlobalStyleSheet';

export default function Login({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = () => {

    let valid = true;

    // Email validation
    if (!email) {
      setEmailError("Email required");
      valid = false;
    } else if (!email.includes('@')) {
      setEmailError("Invalid email");
      valid = false;
    } else {
      setEmailError('');
    }

    // Password validation
    if (!password) {
      setPasswordError("Password required");
      valid = false;
    } else if (password.length < 6) {
      setPasswordError("Min 6 chars");
      valid = false;
    } else {
      setPasswordError('');
    }

    if (!valid) return;

    // Firebase login
    signInWithEmailAndPassword(auth, email, password)
      .then(() => navigation.replace("Home"))
      .catch(err => alert(err.message));
  };

  return (
    <ImageBackground
      source={require('../../assets/blue.jpeg')} // 👈 your image
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: "center"
      }}>

        <View style={styles.container}>

          <Text style={styles.title}>Login</Text>

          {/* EMAIL */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
          />
          {emailError ? (
            <Text style={{ color: 'red' }}>{emailError}</Text>
          ) : null}

          {/* PASSWORD */}
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          {passwordError ? (
            <Text style={{ color: 'red' }}>{passwordError}</Text>
          ) : null}

          {/* LOGIN BUTTON */}
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          {/* NAVIGATION */}
          <Text
            onPress={() => navigation.navigate("Signup")}
            style={styles.link}
          >
            Go to Signup
          </Text>

        </View>

      </View>
    </ImageBackground>
  );
}