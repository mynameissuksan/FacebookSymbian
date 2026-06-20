/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';

const { height } = Dimensions.get('window');

// Facebook "f" logo as SVG-like dots pattern using View components

const FacebookSplashScreen = () => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.85)).current;
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;
  const dot4 = useRef(new Animated.Value(0.3)).current;
  const dot5 = useRef(new Animated.Value(0.3)).current;

  const dotAnims = [dot1, dot2, dot3, dot4, dot5];

  useEffect(() => {
    // Fade in and scale up logo
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 60,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Animate loading dots sequentially
    const animateDots = () => {
      const dotAnimations = dotAnims.map((dot, index) =>
        Animated.sequence([
          Animated.delay(index * 120),
          Animated.timing(dot, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0.3,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
      );

      Animated.loop(Animated.stagger(0, dotAnimations)).start();
    };

    const dotTimeout = setTimeout(animateDots, 800);
    return () => clearTimeout(dotTimeout);
  }, [dotAnims, fadeAnim, scaleAnim]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#3b5998" />

      {/* Background gradient simulation */}
      <View style={styles.backgroundTop} />
      <View style={styles.backgroundBottom} />

      {/* Main logo area */}
      <Animated.View
        style={[
          styles.centerContent,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        <Text style={styles.facebookText}>facebook</Text>

        {/* Loading dots */}
        <View style={styles.dotsContainer}>
          {dotAnims.map((dot, index) => (
            <Animated.View key={index} style={[styles.dot, { opacity: dot }]} />
          ))}
        </View>
      </Animated.View>

      {/* Phone mockup on right side (decorative) */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#3b5998',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backgroundTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    backgroundColor: '#3b5998',
  },
  backgroundBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: height * 0.5,
    backgroundColor: '#3b5998',
  },
  centerContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  facebookText: {
    fontSize: 42,
    fontWeight: '300',
    color: '#FFFFFF',
    letterSpacing: 1.5,
    fontFamily: 'Roboto-Bold', 
    marginBottom: 16,
    textShadowColor: 'rgba(0,0,0,0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
});

export default FacebookSplashScreen;
