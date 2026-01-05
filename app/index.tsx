import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { Image } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

export default function IntroScreen() {
  const router = useRouter();
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 1800,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) router.replace('/(tabs)');
    });
  }, []);

  const barWidth = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.brandWrap}>
          <Image
            source={require('@/assets/images/splash-icon.png')}
            style={styles.logoImage}
            contentFit="contain"
          />
        </View>

        <View style={{ height: 16 }} />
       
        <View style={styles.progressMini} />
        
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: barWidth }]} />
        </View>

       
        <View style={styles.waveBottom} />
        <View style={styles.waveBottom2} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  container: { flex: 1, backgroundColor: '#000', alignItems: 'center', paddingTop: 40 },
  brandWrap: { width: 280, alignItems: 'center', marginTop: 40 },
  logoImage: {
    width: 260,
    height: 180,
    tintColor: undefined,
    shadowColor: 'rgba(176,72,52,0.9)',
    shadowOpacity: 0.8,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 0 },
  },
  webPill: {
    marginLeft: 12,
    backgroundColor: '#B04834',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
  },
  webPillText: { color: '#fff', fontWeight: '800', fontSize: 12 },
  progressMini: { width: 220, height: 6, borderRadius: 6, backgroundColor: '#B04834', marginTop: 8, marginBottom: 6 },
  progressTrack: {
    width: 220,
    height: 10,
    borderRadius: 6,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  progressFill: { height: '100%', backgroundColor: '#B04834' },
  waveBottom: {
    position: 'absolute',
    bottom: -120,
    left: -40,
    width: 340,
    height: 340,
    borderRadius: 170,
    backgroundColor: '#FF6B6B',
    opacity: 0.9,
  },
  waveBottom2: {
    position: 'absolute',
    bottom: -100,
    right: -60,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#B04834',
    opacity: 0.95,
  },
});
