import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useThemeStore } from '../../store/Theme.store';

type ThemedTextProps = TextProps & {
  children: React.ReactNode;
  variant?: 'title' | 'subtitle' | 'body';
};

const ThemedText: React.FC<ThemedTextProps> = ({
  children,
  style,
  variant = 'body',
  ...rest
}) => {
  const colors = useThemeStore(state => state.colors);

  const getVariantStyle = () => {
    switch (variant) {
      case 'title':
        return styles.title;
      case 'subtitle':
        return styles.subtitle;
      default:
        return styles.body;
    }
  };

  return (
    <Text style={[{ color: colors.text }, getVariantStyle(), style]} {...rest}>
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  body: {
    fontSize: 16,
  },
});

export default ThemedText;
