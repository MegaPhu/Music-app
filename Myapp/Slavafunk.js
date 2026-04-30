import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Animated,
  Easing,
  Dimensions,
  KeyboardAvoidingView,
  StatusBar,
  Platform,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { useFavorite } from "../contexts/FavoriteContext";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { SlavafunkStyle } from "../Mystyle/slavafunkstyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width, height } = Dimensions.get("window");
export default function Slavafunk() {
  const navigation = useNavigation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorite();

  const soundRef = useRef(null);
  const isMountedRef = useRef(true);

  const albumRotation = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const rotationAnimationRef = useRef(null);
  const pulseAnimationRef = useRef(null);

  const route = useRoute();
  const { song } = route.params || {};
  const defaultSong = {
    id: "1",
    title: "SLAVA FUNK",
    artist: "yngastrobeatz. • MVSTERIOUS • Hxmr",
    source: require("../assets/photomusic/SLAVA_FUNK.png"),
    audioFile: require("../assets/mp3/SLAVAFUNK_MVSTERIOUS.mp3"),
    screen: "Slavafunk",
  };
  const songData = song || defaultSong;

  useEffect(() => {
    const setupAudio = async () => {
      try {
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: true,
          shouldDuckAndroid: true,
        });

        if (isMountedRef.current) {
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }).start();
        }
      } catch (error) {
        console.log("Audio setup error:", error);
      }
    };

    setupAudio();

    return () => {
      isMountedRef.current = false;
      stopAllAnimations();
      unloadSound();
    };
  }, []);

  const startRotation = () => {
    if (!isMountedRef.current) return;
    albumRotation.setValue(0);
    if (rotationAnimationRef.current) {
      rotationAnimationRef.current.stop();
    }

    rotationAnimationRef.current = Animated.loop(
      Animated.timing(albumRotation, {
        toValue: 1,
        duration: 15000,
        easing: Easing.linear,
        useNativeDriver: true,
        isInteraction: false,
      })
    );

    rotationAnimationRef.current.start();
  };

  const startPulseAnimation = () => {
    if (!isMountedRef.current) return;

    if (pulseAnimationRef.current) {
      pulseAnimationRef.current.stop();
    }

    pulseAnimationRef.current = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    );

    pulseAnimationRef.current.start();
  };

  const stopAllAnimations = () => {
    if (rotationAnimationRef.current) {
      rotationAnimationRef.current.stop();
      rotationAnimationRef.current = null;
    }
    if (pulseAnimationRef.current) {
      pulseAnimationRef.current.stop();
      pulseAnimationRef.current = null;
    }

    albumRotation.stopAnimation();
    pulseAnim.stopAnimation();
  };

  const unloadSound = async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
      } catch (error) {
        console.log("Sound unload error:", error);
      } finally {
        soundRef.current = null;
      }
    }
  };

  useEffect(() => {
    if (!isMountedRef.current) return;

    if (isPlaying) {
      startRotation();
      startPulseAnimation();
    } else {
      stopAllAnimations();
    }
  }, [isPlaying]);

  const [isRepeat, setIsRepeat] = useState(false);
  const isRepeatRef = useRef(isRepeat);

  useEffect(() => {
    isRepeatRef.current = isRepeat;
  }, [isRepeat]);

  const handleRepeatToggle = () => {
    setIsRepeat((prev) => !prev); // อัปเดต state
  };

  const onPlaybackStatusUpdate = async (status) => {
    if (!isMountedRef.current || !status.isLoaded) return;

    setPosition(status.positionMillis || 0);
    setDuration(status.durationMillis || 1);
    setIsPlaying(!!status.isPlaying);

    if (status.didJustFinish && soundRef.current) {
      if (isRepeatRef.current) {
        try {
          await soundRef.current.stopAsync(); // หยุดก่อนเล่นซ้ำ
          await soundRef.current.setPositionAsync(0); // รีเซ็ต
          await soundRef.current.playAsync(); // เล่นใหม่ทันที
          setIsPlaying(true);
        } catch (error) {
          console.log("Repeat play error:", error);
        }
      } else {
        // Repeat OFF
        setIsPlaying(false);
      }
    }
  };

  const togglePlayStop = async () => {
    if (isLoading || !isMountedRef.current) return;

    try {
      if (!soundRef.current) {
        setIsLoading(true);
        const { sound: newSound } = await Audio.Sound.createAsync(
          require("../assets/mp3/SLAVAFUNK_MVSTERIOUS.mp3"),
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );
        soundRef.current = newSound;
        setIsPlaying(true);
      } else if (isPlaying) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
      } else {
        await soundRef.current.playAsync();
        setIsPlaying(true);
      }
    } catch (error) {
      console.log("Error playing sound:", error);
      Alert.alert("Playback Error", error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    if (!isMountedRef.current) return;
    stopAllAnimations();
    unloadSound();
    setIsPlaying(false);
    setPosition(0);

    navigation.navigate("Home");
  };

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        if (soundRef.current && isPlaying) {
          soundRef.current.pauseAsync().catch(() => {});
        }
      };
    }, [isPlaying])
  );

  const formatTime = (millis) => {
    const totalSeconds = Math.floor(millis / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  const rotateInterpolate = albumRotation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  //สุ่มเพลง
  const handleShuffle = () => {
    const songScreens = ["Matushka", "Noeraamor", "Passo", "Next"];
    const randomIndex = Math.floor(Math.random() * songScreens.length);
    const randomScreen = songScreens[randomIndex];

    navigation.navigate(randomScreen);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#00000f", "#2a004b", "#ffb6c1"]}
        style={SlavafunkStyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            SlavafunkStyle.decorativeCircle,
            {
              top: height * 0.1,
              left: width * 0.1,
              width: width * 0.6,
              height: width * 0.6,
            },
          ]}
        />
        <View
          style={[
            SlavafunkStyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={SlavafunkStyle.particle1} />
        <View style={SlavafunkStyle.particle2} />
        <View style={SlavafunkStyle.particle3} />

        <View style={SlavafunkStyle.header}>
          <TouchableOpacity
            style={SlavafunkStyle.backButton}
            onPress={handleBack}
          >
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={SlavafunkStyle.headerTitleContainer}>
            <Text style={SlavafunkStyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={SlavafunkStyle.headerTitle}>SLAVA FUNK</Text>
          </View>

          <TouchableOpacity
            style={SlavafunkStyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[SlavafunkStyle.content, { opacity: fadeAnim }]}>
          <View style={SlavafunkStyle.albumContainer}>
            <View style={SlavafunkStyle.albumShadow}>
              <Animated.Image
                source={require("../assets/photomusic/SLAVA_FUNK.png")}
                style={[
                  SlavafunkStyle.albumArt,
                  {
                    transform: [{ rotate: rotateInterpolate }],
                  },
                ]}
                resizeMode="cover"
              />
            </View>
            <View style={SlavafunkStyle.vinylCenter}>
              <View style={SlavafunkStyle.vinylDot} />
            </View>
          </View>

          <View style={SlavafunkStyle.songInfo}>
            <Text style={SlavafunkStyle.songTitle}>SLAVA FUNK</Text>
            <Text
              style={[
                SlavafunkStyle.artist,
                { fontSize: 19, fontWeight: "800" },
              ]}
            >
              (SLOWED)
            </Text>
            <Text style={SlavafunkStyle.artist}>
              yngastrobeatz. • MVSTERIOUS • Hxmr
            </Text>
          </View>

          <View style={SlavafunkStyle.progressContainer}>
            <Slider
              style={SlavafunkStyle.slider}
              minimumValue={0}
              maximumValue={duration}
              value={position}
              minimumTrackTintColor="#44008b"
              maximumTrackTintColor="rgba(255,228,242,0.2)"
              thumbTintColor="#ffe4f2"
              thumbStyle={SlavafunkStyle.thumbStyle}
              onSlidingComplete={async (value) => {
                if (soundRef.current) {
                  await soundRef.current.setPositionAsync(value);
                }
              }}
            />
            <View style={SlavafunkStyle.timeContainer}>
              <Text style={SlavafunkStyle.timeText}>
                {formatTime(position)}
              </Text>
              <Text style={SlavafunkStyle.timeText}>
                {formatTime(duration)}
              </Text>
            </View>
          </View>

          <View style={SlavafunkStyle.controlsContainer}>
            <TouchableOpacity
              style={SlavafunkStyle.controlButton}
              onPress={handleShuffle}
            >
              <Ionicons
                name="shuffle"
                size={26}
                color="rgba(255,255,255,0.7)"
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={SlavafunkStyle.controlButton}
              onPress={() => navigation.navigate("Matushka")}
            >
              <Ionicons name="play-skip-back" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                SlavafunkStyle.playButton,
                isLoading && SlavafunkStyle.disabledButton,
              ]}
              onPress={togglePlayStop}
              disabled={isLoading}
            >
              <Animated.View
                style={[
                  SlavafunkStyle.playButtonInner,
                  { transform: [{ scale: pulseAnim }] },
                ]}
              >
                <Ionicons
                  name={isLoading ? "hourglass" : isPlaying ? "pause" : "play"}
                  size={36}
                  color="#ffffff"
                />
              </Animated.View>
            </TouchableOpacity>

            <TouchableOpacity
              style={SlavafunkStyle.controlButton}
              onPress={() => navigation.navigate("Noeraamor")}
            >
              <Ionicons name="play-skip-forward" size={28} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity
              style={SlavafunkStyle.controlButton}
              onPress={handleRepeatToggle}
            >
              <Ionicons
                name="repeat"
                size={26}
                color={isRepeat ? "#ff0084ff" : "rgba(255,255,255,0.7)"}
              />
            </TouchableOpacity>
          </View>

          <View style={SlavafunkStyle.additionalControls}>
            <TouchableOpacity
              style={SlavafunkStyle.restartButton}
              onPress={() => {
                if (soundRef.current) {
                  soundRef.current.setPositionAsync(0);
                  if (!isPlaying) {
                    soundRef.current.playAsync();
                    setIsPlaying(true);
                  }
                }
              }}
            >
              <Ionicons name="refresh" size={20} color="#fff" />
              <Text style={SlavafunkStyle.restartButtonText}>Restart</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        <View style={SlavafunkStyle.nowPlayingBar}>
          <View style={SlavafunkStyle.nowPlayingIndicator}>
            <View
              style={[
                SlavafunkStyle.playingDot,
                isPlaying && SlavafunkStyle.playingDotActive,
              ]}
            />
            <Text style={SlavafunkStyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
