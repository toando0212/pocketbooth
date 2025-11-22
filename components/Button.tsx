import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';

interface ButtonProps {
  children: React.ReactNode;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  fullWidth?: boolean;
  style?: ViewStyle;
  disabled?: boolean;
  textStyle?: TextStyle;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onPress, 
  variant = 'primary', 
  fullWidth = false, 
  style,
  disabled = false,
  textStyle
}) => {
  
  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return styles.primary;
      case 'secondary':
        return styles.secondary;
      case 'danger':
        return styles.danger;
      case 'outline':
        return styles.outline;
      default:
        return styles.primary;
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case 'primary': return { color: 'white' };
      case 'danger': return { color: 'white' };
      default: return { color: 'black' };
    }
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        styles.base,
        getVariantStyle(),
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        style
      ]}
    >
      <Text style={[styles.text, getTextStyle(), textStyle]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // Neo-pop hard shadow simulation
    borderBottomWidth: 5, 
    borderRightWidth: 4,
    marginBottom: 2, 
  },
  fullWidth: {
    width: '100%',
  },
  primary: {
    backgroundColor: '#1a1a1a',
  },
  secondary: {
    backgroundColor: 'white',
  },
  danger: {
    backgroundColor: '#EF4444',
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: 'white',
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
  text: {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  disabled: {
    opacity: 0.5,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    transform: [{translateY: 3}],
  }
});
