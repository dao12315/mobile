import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import type { RootStackParamList } from '../routes/Navigator';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';


type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export default function SplashScreen({ navigation }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 1500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/img/logo.png')} style={styles.logo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffd0d6',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
  },
  logo: { width: 500, height: 500, resizeMode: 'contain' },
});
