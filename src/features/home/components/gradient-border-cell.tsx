import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type GradientBorderCellProps = {
  active: boolean;
  onPress: () => void;
  size: number;
  borderWidth?: number;
  gradientColors?: string[];
  activeBackground?: string;
  inactiveBackground?: string;
  children: React.ReactNode;
};

const GradientBorderCell: React.FC<GradientBorderCellProps> = ({
  active,
  onPress,
  size,
  borderWidth = 2,
  gradientColors = ['#ffe86a', '#bb974f', '#ffe86a'],
  activeBackground = '#fffde7',
  inactiveBackground = '#eef0f7',
  children,
}) => {
  const cellStyle: ViewStyle = {
    width: '100%',
    height: '100%',
    backgroundColor: active ? activeBackground : inactiveBackground,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  };

  if (!active) {
    return (
      <TouchableOpacity
        style={[
          s.base,
          { width: size, height: size, backgroundColor: inactiveBackground },
        ]}
        onPress={onPress}
        activeOpacity={0.6}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ width: size, height: size, padding: borderWidth }}
    >
      <TouchableOpacity style={cellStyle} onPress={onPress} activeOpacity={0.6}>
        {children}
      </TouchableOpacity>
    </LinearGradient>
  );
};

const s = StyleSheet.create({
  base: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
});

export default GradientBorderCell;
