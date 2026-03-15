/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View } from 'react-native';

export const AppBar = () => {
  return (
    <View
      style={{
        height: 40,
        backgroundColor: '#3f6aae',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text style={{ color: '#fff', fontSize: 24, fontWeight: 'bold' }}>
        Enter
      </Text>
    </View>
  );
};
