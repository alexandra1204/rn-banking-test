import React from 'react';
import { Image, StyleSheet } from 'react-native';

const Icon = ({ name, size = 24, style = {} }) => {
  return (
    <Image
      source={require(`../../assets/icons/${name}.png`)}
      style={[
        styles.icon,
        { width: size, height: size },
        style
      ]}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    resizeMode: 'contain',
  },
});

export default Icon;