import { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, StyleSheet, Text, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");

export default function HomeScreen() {
  const orb1X = useRef(new Animated.Value(-40)).current;
  const orb1Y = useRef(new Animated.Value(100)).current;

  const orb2X = useRef(new Animated.Value(width - 120)).current;
  const orb2Y = useRef(new Animated.Value(height * 0.55)).current;

  const orb3Scale = useRef(new Animated.Value(0.8)).current;
  const glow = useRef(new Animated.Value(0.4)).current;

  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const clock = setInterval(() => {
      setTime(new Date());
    }, 1000);

    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(orb1X, {
            toValue: width - 130,
            duration: 8000,
            useNativeDriver: true,
          }),
          Animated.timing(orb1Y, {
            toValue: height * 0.52,
            duration: 8000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(orb1X, {
            toValue: -40,
            duration: 8000,
            useNativeDriver: true,
          }),
          Animated.timing(orb1Y, {
            toValue: 100,
            duration: 8000,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(orb2X, {
            toValue: 30,
            duration: 10000,
            useNativeDriver: true,
          }),
          Animated.timing(orb2Y, {
            toValue: 180,
            duration: 10000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(orb2X, {
            toValue: width - 120,
            duration: 10000,
            useNativeDriver: true,
          }),
          Animated.timing(orb2Y, {
            toValue: height * 0.55,
            duration: 10000,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.parallel([
          Animated.timing(orb3Scale, {
            toValue: 1.3,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(glow, {
            toValue: 0.9,
            duration: 3000,
            useNativeDriver: true,
          }),
        ]),
        Animated.parallel([
          Animated.timing(orb3Scale, {
            toValue: 0.8,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(glow, {
            toValue: 0.4,
            duration: 3000,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ).start();

    return () => clearInterval(clock);
  }, []);

  const formattedTime = time.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = time.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.grid}>
        {Array.from({ length: 14 }).map((_, i) => (
          <View
            key={`v-${i}`}
            style={[styles.verticalLine, { left: `${i * 8}%` }]}
          />
        ))}

        {Array.from({ length: 22 }).map((_, i) => (
          <View
            key={`h-${i}`}
            style={[styles.horizontalLine, { top: `${i * 5}%` }]}
          />
        ))}
      </View>

      <Animated.View
        style={[
          styles.orb,
          styles.orbBlue,
          {
            transform: [{ translateX: orb1X }, { translateY: orb1Y }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.orb,
          styles.orbPurple,
          {
            transform: [{ translateX: orb2X }, { translateY: orb2Y }],
          },
        ]}
      />

      <Animated.View
        style={[
          styles.centerOrb,
          {
            opacity: glow,
            transform: [{ scale: orb3Scale }],
          },
        ]}
      />

      <View style={styles.content}>
        <Text style={styles.badge}>SYSTEM ONLINE</Text>

        <Text style={styles.title}>NIGHT MODE</Text>

        <Text style={styles.subtitle}>React Native Motion Experiment</Text>

        <View style={styles.clockCard}>
          <Text style={styles.time}>{formattedTime}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>

        <View style={styles.bottomInfo}>
          <Text style={styles.smallLabel}>EXPO LIVE</Text>
          <View style={styles.dot} />
          <Text style={styles.smallText}>Animated Interface</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#050816",
    overflow: "hidden",
  },

  grid: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.12,
  },

  verticalLine: {
    position: "absolute",
    width: 1,
    height: "100%",
    backgroundColor: "#38bdf8",
  },

  horizontalLine: {
    position: "absolute",
    height: 1,
    width: "100%",
    backgroundColor: "#38bdf8",
  },

  orb: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 999,
    opacity: 0.45,
  },

  orbBlue: {
    backgroundColor: "#0ea5e9",
    shadowColor: "#0ea5e9",
    shadowOpacity: 1,
    shadowRadius: 45,
    elevation: 30,
  },

  orbPurple: {
    backgroundColor: "#8b5cf6",
    shadowColor: "#8b5cf6",
    shadowOpacity: 1,
    shadowRadius: 45,
    elevation: 30,
  },

  centerOrb: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 999,
    backgroundColor: "#22d3ee",
    alignSelf: "center",
    top: height * 0.32,
    opacity: 0.35,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    zIndex: 10,
  },

  badge: {
    color: "#67e8f9",
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 3,
    marginBottom: 14,
  },

  title: {
    color: "#f8fafc",
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 5,
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 14,
    marginTop: 8,
    letterSpacing: 1,
  },

  clockCard: {
    marginTop: 38,
    paddingVertical: 22,
    paddingHorizontal: 28,
    borderRadius: 24,
    backgroundColor: "rgba(15,23,42,0.68)",
    borderWidth: 1,
    borderColor: "rgba(125,211,252,0.25)",
    alignItems: "center",
  },

  time: {
    color: "#ffffff",
    fontSize: 38,
    fontWeight: "700",
    letterSpacing: 3,
  },

  date: {
    color: "#7dd3fc",
    marginTop: 8,
    fontSize: 14,
    textTransform: "capitalize",
  },

  bottomInfo: {
    position: "absolute",
    bottom: 60,
    flexDirection: "row",
    alignItems: "center",
  },

  smallLabel: {
    color: "#38bdf8",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
  },

  dot: {
    width: 5,
    height: 5,
    borderRadius: 10,
    backgroundColor: "#22c55e",
    marginHorizontal: 10,
  },

  smallText: {
    color: "#64748b",
    fontSize: 11,
    letterSpacing: 1,
  },
});
