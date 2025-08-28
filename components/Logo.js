import React from 'react';
import { View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { styles } from '../styles/styles';

const Logo = () => (
  <View style={styles.logoContainer}>
    <Icon name="description" size={28} color="#51a2e8ff" />
    <Text style={styles.logoText}>DOCHUB</Text>
  </View>
);

export default Logo;