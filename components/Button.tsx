import React from 'react';
import { TouchableOpacity, Text, ViewStyle, TextStyle } from 'react-native';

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
  
  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: '#1a1a1a' };
      case 'secondary':
        return { backgroundColor: 'white' };
      case 'danger':
        return { backgroundColor: '#EF4444' };
      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderColor: 'white',
          borderBottomWidth: 2,
          borderRightWidth: 2
        };
      default:
        return { backgroundColor: '#1a1a1a' };
    }
  };

  const getTextColor = (): TextStyle => {
    switch (variant) {
      case 'primary': return { color: 'white' };
      case 'danger': return { color: 'white' };
      default: return { color: 'black' };
    }
  };

  const baseStyle: ViewStyle = {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 5,
    borderRightWidth: 4,
    marginBottom: 2
  };

  const fullWidthStyle: ViewStyle = fullWidth ? { width: '100%' } : {};

  const disabledStyle: ViewStyle = disabled ? {
    opacity: 0.5,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    transform: [{ translateY: 3 }]
  } : {};

  const textBaseStyle: TextStyle = {
    fontFamily: 'SpaceGrotesk_700Bold',
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1
  };

  return (
    <TouchableOpacity 
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
      style={[
        baseStyle,
        getVariantStyle(),
        fullWidthStyle,
        disabledStyle,
        style
      ]}
    >
      <Text style={[textBaseStyle, getTextColor(), textStyle]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};
