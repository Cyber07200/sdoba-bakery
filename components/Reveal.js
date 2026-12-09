import { useEffect, useRef, useState } from 'react';
import { Platform, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { motion } from '../theme';

// Плавное появление блока (fade + сдвиг вверх), когда он попадает в экран.
export default function Reveal({ children, delay = 0, style }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const progress = useSharedValue(0);

  useEffect(() => {
    const node = ref.current;
    if (Platform.OS !== 'web' || typeof IntersectionObserver === 'undefined' || !node) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    // При «уменьшить движение» показываем блок сразу, не дожидаясь прокрутки.
    if (!visible && !reduced) return;
    progress.value = reduced
      ? 1
      : withDelay(delay, withTiming(1, { duration: motion.slow, easing: Easing.out(Easing.cubic) }));
  }, [visible, reduced, delay, progress]);

  const animated = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 28 }],
  }));

  return (
    <View ref={ref} style={style}>
      <Animated.View style={[{ flexGrow: 1 }, animated]}>{children}</Animated.View>
    </View>
  );
}
