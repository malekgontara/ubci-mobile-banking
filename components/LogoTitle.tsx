import React from 'react';
import { Image } from 'react-native';

export default function LogoTitle() {
  return (
    <Image
      source={require('../assets/images/logo.png')} 
      style={{ width: 220, height: 55, resizeMode: 'contain' , marginLeft:-50}}
    />
  );
}
