import { useEffect } from 'react';
import { ScrollView } from 'react-native';
import Head from 'expo-router/head';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import Footer from './Footer';
import { CART_BAR_HEIGHT, useCartBarVisible } from './CartBar';
import { seo } from '../lib/seo';
import { colors, motion } from '../theme';

// Обёртка страницы: SEO-теги, прокрутка, плавное появление при переходе, подвал.
// meta — запись из pages в lib/seo.js.
export default function Page({ meta, children, footerBackground }) {
  const reduced = useReducedMotion();
  const cartBar = useCartBarVisible();
  const enter = useSharedValue(0);

  useEffect(() => {
    enter.value = reduced ? 1 : withTiming(1, { duration: motion.base, easing: Easing.out(Easing.quad) });
  }, [enter, reduced]);

  const animated = useAnimatedStyle(() => ({
    opacity: enter.value,
    transform: [{ translateY: (1 - enter.value) * 12 }],
  }));

  const m = seo(meta);

  return (
    <>
      <Head>
        <title>{m.title}</title>
        <meta name="description" content={m.description} />
        <link rel="canonical" href={m.alternates.canonical} />
        <meta property="og:title" content={m.title} />
        <meta property="og:description" content={m.description} />
        <meta property="og:url" content={m.openGraph.url} />
      </Head>
      <ScrollView
        style={{ flex: 1, backgroundColor: colors.cream }}
        contentContainerStyle={{ flexGrow: 1, paddingBottom: cartBar ? CART_BAR_HEIGHT : 0 }}
      >
        <Animated.View role="main" style={[{ flexGrow: 1 }, animated]}>
          {children}
        </Animated.View>
        <Footer background={footerBackground} />
      </ScrollView>
    </>
  );
}
