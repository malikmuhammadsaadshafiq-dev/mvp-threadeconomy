import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';

const AnimatedView = Animated.createAnimatedComponent(View);

export default function AuroraBackground() {
  const blob1X = useSharedValue(0);
  const blob1Y = useSharedValue(0);
  const blob1Scale = useSharedValue(1);
  
  const blob2X = useSharedValue(0);
  const blob2Y = useSharedValue(0);
  const blob2Scale = useSharedValue(1);
  
  const blob3X = useSharedValue(0);
  const blob3Y = useSharedValue(0);
  const blob3Scale = useSharedValue(1);

  useEffect(() => {
    blob1X.value = withRepeat(
      withSequence(
        withTiming(30, { duration: 4000, easing: Easing.ease }),
        withTiming(-20, { duration: 4000, easing: Easing.ease }),
        withTiming(0, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
    
    blob1Y.value = withRepeat(
      withSequence(
        withTiming(-50, { duration: 4000, easing: Easing.ease }),
        withTiming(30, { duration: 4000, easing: Easing.ease }),
        withTiming(0, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
    
    blob1Scale.value = withRepeat(
      withSequence(
        withTiming(1.1, { duration: 4000, easing: Easing.ease }),
        withTiming(0.9, { duration: 4000, easing: Easing.ease }),
        withTiming(1, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );

    blob2X.value = withRepeat(
      withSequence(
        withTiming(-30, { duration: 4000, easing: Easing.ease }),
        withTiming(20, { duration: 4000, easing: Easing.ease }),
        withTiming(0, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
    
    blob2Y.value = withRepeat(
      withSequence(
        withTiming(40, { duration: 4000, easing: Easing.ease }),
        withTiming(-30, { duration: 4000, easing: Easing.ease }),
        withTiming(0, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
    
    blob2Scale.value = withRepeat(
      withSequence(
        withTiming(0.95, { duration: 4000, easing: Easing.ease }),
        withTiming(1.05, { duration: 4000, easing: Easing.ease }),
        withTiming(1, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );

    blob3X.value = withRepeat(
      withSequence(
        withTiming(20, { duration: 4000, easing: Easing.ease }),
        withTiming(-40, { duration: 4000, easing: Easing.ease }),
        withTiming(0, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
    
    blob3Y.value = withRepeat(
      withSequence(
        withTiming(-20, { duration: 4000, easing: Easing.ease }),
        withTiming(50, { duration: 4000, easing: Easing.ease }),
        withTiming(0, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
    
    blob3Scale.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 4000, easing: Easing.ease }),
        withTiming(0.92, { duration: 4000, easing: Easing.ease }),
        withTiming(1, { duration: 4000, easing: Easing.ease })
      ),
      -1,
      true
    );
  }, []);

  const blob1Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: blob1X.value },
      { translateY: blob1Y.value },
      { scale: blob1Scale.value },
    ],
  }));

  const blob2Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: blob2X.value },
      { translateY: blob2Y.value },
      { scale: blob2Scale.value },
    ],
  }));

  const blob3Style = useAnimatedStyle(() => ({
    transform: [
      { translateX: blob3X.value },
      { translateY: blob3Y.value },
      { scale: blob3Scale.value },
    ],
  }));

  return (
    <View style={styles.container}>
      <AnimatedView style={[styles.blob, styles.blob1, blob1Style]} />
      <AnimatedView style={[styles.blob, styles.blob2, blob2Style]} />
      <AnimatedView style={[styles.blob, styles.blob3, blob3Style]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    zIndex: 0,
  },
  blob: {
    position: 'absolute',
    borderRadius: 250,
    opacity: 0.4,
  },
  blob1: {
    width: 500,
    height: 500,
    backgroundColor: '#7c3aed',
    top: '-10%',
    left: '20%',
  },
  blob2: {
    width: 400,
    height: 400,
    backgroundColor: '#06b6d4',
    bottom: '10%',
    right: '10%',
  },
  blob3: {
    width: 350,
    height: 350,
    backgroundColor: '#f43f5e',
    top: '40%',
    left: '50%',
  },
});