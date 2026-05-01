import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity, ImageBackground } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../backend/firebase';
import styles from '../styles/GlobalStyleSheet';

export default function Signup({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const registerUser = () => {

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

    // Firebase signup
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => navigation.replace("Home"))
      .catch(err => alert(err.message));
  };

  return (
    <ImageBackground
      source={require('../../assets/blue.jpeg')} 
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(255,255,255,0.3)', 
        justifyContent: "center"
      }}>

        <View style={styles.container}>
          <Text style={styles.title}>Signup</Text>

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

          {/* REGISTER BUTTON */}
          <TouchableOpacity style={styles.button} onPress={registerUser}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>

          {/* NAVIGATION */}
          <Text
            onPress={() => navigation.navigate("Login")}
            style={styles.link}
          >
            Already have an account? Login
          </Text>

        </View>

      </View>
    </ImageBackground>
  );
}