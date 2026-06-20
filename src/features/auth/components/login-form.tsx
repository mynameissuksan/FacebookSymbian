/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import { View, TextInput, Text } from 'react-native';
import LoginButton from '../ui/login-button';

const LoginForm = () => {
  const [focusField, setFocusField] = useState<string | null>(null);

  const getStyle = (name: string | null) => ({
    borderWidth: 2,
    borderColor: focusField === name ? '#f1b64b' : '#ccc',
    height: 40,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  });

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 16, color: '#555' }}>Email or Phone:</Text>
      <TextInput
        onFocus={() => setFocusField('email')}
        onBlur={() => setFocusField(null)}
        style={getStyle('email')}
      />
      <Text style={{ fontSize: 16, color: '#555' }}>Password: </Text>
      <TextInput
        secureTextEntry
        onFocus={() => setFocusField('password')}
        onBlur={() => setFocusField(null)}
        style={getStyle('password')}
      />
      <LoginButton />
    </View>
  );
};

export default LoginForm;
