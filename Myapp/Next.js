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
import { Nextstyle } from "../Mystyle/nextstyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width, height } = Dimensions.get("window");

// ข้อมูลเนื้อร้องตามเวลา
const lyrics = [
    { "time": 0, "text": "Na festa do fim de semana, só rolê bom" },
    { "time": 3480, "text": "Ela chega e desencana com o passo bem solto" },
    { "time": 7160, "text": "Na festa do fim de semana, só rolê bom" },
    { "time": 10890, "text": "Ela chega e desencana com o passo bem solto" },
    { "time": 13640, "text": "Mata (boom, boom, boom)" },
    { "time": 19590, "text": "Mato bem" },
    { "time": 21020, "text": "Mata (boom, boom, boom)" },
    { "time": 26950, "text": "Mato bem" },
    { "time": 28660, "text": "Mata (boom, boom, boom)" },
    { "time": 36410, "text": "Na festa do fim de semana, só rolê bom" },
    { "time": 40160, "text": "Ela chega e desencana com o passo bem solto" },
    { "time": 43750, "text": "Na festa do fim de semana, só rolê bom" },
    { "time": 47330, "text": "Ela chega e desencana com o passo bem solto" },
    { "time": 50790, "text": "Mata" },
    { "time": 57850, "text": "Mata (boom, boom, boom)" },
    { "time": 63890, "text": "Mato bem" },
    { "time": 65430, "text": "Mata (boom, boom, boom)" },
    { "time": 78750, "text": "Mato bem" },
    { "time": 80190, "text": "Mata (boom, boom, boom)" }
];

export default function Next() {
  const navigation = useNavigation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const { toggleFavorite, isFavorite } = useFavorite();
  const [currentLyric, setCurrentLyric] = useState(lyrics[0].text);
  const lyricFloatAnim = useRef(new Animated.Value(0)).current;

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
    id: "4",
    source: require("../assets/photomusic/NEXT.png"),
    title: "NEXT!",
    screen: "Next",
    audioFile: require("../assets/mp3/NEXT! - NCTS.mp3"),
    artist: "NCTS",
  };
  const songData = song || defaultSong;

  // ฟังก์ชันค้นหาเนื้อร้องปัจจุบัน
  const findCurrentLyric = (currentTime) => {
    if (currentTime < lyrics[0].time) {
      return lyrics[0].text;
    }
    for (let i = lyrics.length - 1; i >= 0; i--) {
      if (currentTime >= lyrics[i].time) {
        return lyrics[i].text;
      }
    }
    return lyrics[0].text;
  };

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

  useEffect(() => {
    if (isPlaying) {
      // เมื่อเริ่มเล่น -> เนื้อเพลงลอยขึ้น
      Animated.timing(lyricFloatAnim, {
        toValue: 1,
        duration: 1200,
        easing: Easing.out(Easing.exp),
        useNativeDriver: true,
      }).start();
    } else {
      // เมื่อหยุด -> กลับลงไป
      Animated.timing(lyricFloatAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.in(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [isPlaying]);

  const [isRepeat, setIsRepeat] = useState(false);
  const isRepeatRef = useRef(isRepeat);

  useEffect(() => {
    isRepeatRef.current = isRepeat;
  }, [isRepeat]);

  const handleRepeatToggle = () => {
    setIsRepeat((prev) => !prev);
  };

  const onPlaybackStatusUpdate = async (status) => {
    if (!isMountedRef.current || !status.isLoaded) return;

    setPosition(status.positionMillis || 0);
    setDuration(status.durationMillis || 1);
    setIsPlaying(!!status.isPlaying);

    // อัพเดตเนื้อร้องตามเวลาปัจจุบัน
    if (status.positionMillis) {
      const lyric = findCurrentLyric(status.positionMillis);
      setCurrentLyric(lyric);
    }

    if (status.didJustFinish && soundRef.current) {
      if (isRepeatRef.current) {
        try {
          await soundRef.current.stopAsync(); // หยุดก่อนเล่นซ้ำ
          await soundRef.current.setPositionAsync(0); // รีเซ็ต
          await soundRef.current.playAsync(); // เล่นใหม่ทันที
          setIsPlaying(true);
          setCurrentLyric(lyrics[0].text);
        } catch (error) {
          console.log("Repeat play error:", error);
        }
      } else {
        setIsPlaying(false);
        setCurrentLyric(lyrics[0].text);
      }
    }
  };

  const togglePlayStop = async () => {
    if (isLoading || !isMountedRef.current) return;

    try {
      if (!soundRef.current) {
        setIsLoading(true);
        const { sound: newSound } = await Audio.Sound.createAsync(
          require("../assets/mp3/NEXT! - NCTS.mp3"),
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );
        soundRef.current = newSound;

        // อัปเดตเนื้อเพลงทันทีตอนเริ่มเล่น
        const status = await newSound.getStatusAsync();
        const initialLyric =
          findCurrentLyric(status.positionMillis || 0) || lyrics[0].text;
        setCurrentLyric(initialLyric);

        setIsPlaying(true);
      } else if (isPlaying) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
      } else {
        // 🎯 เมื่อ resume ก็อัปเดตเนื้อเพลงทันทีตามตำแหน่งล่าสุด
        const status = await soundRef.current.getStatusAsync();
        const lyric = findCurrentLyric(status.positionMillis || 0);
        setCurrentLyric(lyric);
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
    setCurrentLyric("Next");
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
    const songScreens = ["Slavafunk", "Noeraamor", "Passo", "Matushka"];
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
        style={Nextstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Nextstyle.decorativeCircle,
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
            Nextstyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Nextstyle.particle1} />
        <View style={Nextstyle.particle2} />
        <View style={Nextstyle.particle3} />

        <View style={Nextstyle.header}>
          <TouchableOpacity style={Nextstyle.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Nextstyle.headerTitleContainer}>
            <Text style={Nextstyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Nextstyle.headerTitle}>NEXT!</Text>
          </View>

          <TouchableOpacity
            style={Nextstyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[Nextstyle.content, { opacity: fadeAnim }]}>
          <View style={Nextstyle.mainContent}>
            {/* ส่วนบน: อัลบั้ม */}
            <View style={Nextstyle.albumContainer}>
              <View style={Nextstyle.albumShadow}>
                <Animated.Image
                  source={require("../assets/photomusic/NEXT.png")}
                  style={[
                    Nextstyle.albumArt,
                    {
                      transform: [{ rotate: rotateInterpolate }],
                    },
                  ]}
                  resizeMode="cover"
                />
              </View>
              <View style={Nextstyle.vinylCenter}>
                <View style={Nextstyle.vinylDot} />
              </View>
            </View>

            {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
            <View style={Nextstyle.songInfoSection}>
              {/* เมื่อไม่เล่น: แสดงชื่อเพลงและศิลปิน */}
              <Animated.View
                style={{
                  opacity: lyricFloatAnim.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [1, 0.3, 0], // ชื่อเพลงจางลงเมื่อเนื้อเพลงแสดง
                  }),
                  transform: [
                    {
                      translateY: lyricFloatAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, -10], // เลื่อนขึ้นเล็กน้อย
                      }),
                    },
                  ],
                }}
              >
                <Text style={Nextstyle.songTitle}>NEXT!</Text>
                <Text style={Nextstyle.artist}>NCTS</Text>
              </Animated.View>

              {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
              <Animated.View
                style={[
                  Nextstyle.lyricOverlay,
                  {
                    opacity: lyricFloatAnim.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0, 0.7, 1], // เนื้อเพลงแสดงแทน
                    }),
                    transform: [
                      {
                        translateY: lyricFloatAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [10, 0], // เลื่อนจากล่างขึ้นมาแทนที่
                        }),
                      },
                    ],
                  },
                ]}
              >
                <Text style={Nextstyle.currentLyric}>{currentLyric}</Text>
              </Animated.View>
            </View>

            {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
            <View style={Nextstyle.controlsSection}>
              {/* สไลเดอร์ */}
              <View style={Nextstyle.progressContainer}>
                <Slider
                  style={Nextstyle.slider}
                  minimumValue={0}
                  maximumValue={duration}
                  value={position}
                  minimumTrackTintColor="#44008b"
                  maximumTrackTintColor="rgba(255,228,242,0.2)"
                  thumbTintColor="#ffe4f2"
                  thumbStyle={Nextstyle.thumbStyle}
                  onSlidingComplete={async (value) => {
                    if (soundRef.current) {
                      await soundRef.current.setPositionAsync(value);
                      const lyric = findCurrentLyric(value);
                      setCurrentLyric(lyric);
                    }
                  }}
                />

                <View style={Nextstyle.timeContainer}>
                  <Text style={Nextstyle.timeText}>{formatTime(position)}</Text>
                  <Text style={Nextstyle.timeText}>{formatTime(duration)}</Text>
                </View>
              </View>

              {/* ปุ่มควบคุม */}
              <View style={Nextstyle.controlsContainer}>
                <TouchableOpacity
                  style={Nextstyle.controlButton}
                  onPress={handleShuffle}
                >
                  <Ionicons
                    name="shuffle"
                    size={26}
                    color="rgba(255,255,255,0.7)"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Nextstyle.controlButton}
                  onPress={() => navigation.navigate("Passo")}
                >
                  <Ionicons name="play-skip-back" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    Nextstyle.playButton,
                    isLoading && Nextstyle.disabledButton,
                  ]}
                  onPress={togglePlayStop}
                  disabled={isLoading}
                >
                  <Animated.View
                    style={[
                      Nextstyle.playButtonInner,
                      { transform: [{ scale: pulseAnim }] },
                    ]}
                  >
                    <Ionicons
                      name={
                        isLoading ? "hourglass" : isPlaying ? "pause" : "play"
                      }
                      size={36}
                      color="#ffffff"
                    />
                  </Animated.View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={Nextstyle.controlButton}
                  onPress={() => navigation.navigate("Matushka")}
                >
                  <Ionicons name="play-skip-forward" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Nextstyle.controlButton}
                  onPress={handleRepeatToggle}
                >
                  <Ionicons
                    name="repeat"
                    size={26}
                    color={isRepeat ? "#ff0084ff" : "rgba(255,255,255,0.7)"}
                  />
                </TouchableOpacity>
              </View>

              {/* ปุ่มเพิ่มเติม */}
              <View style={Nextstyle.additionalControls}>
                <TouchableOpacity
                  style={Nextstyle.restartButton}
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
                  <Text style={Nextstyle.restartButtonText}>Restart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={Nextstyle.nowPlayingBar}>
          <View style={Nextstyle.nowPlayingIndicator}>
            <View
              style={[
                Nextstyle.playingDot,
                isPlaying && Nextstyle.playingDotActive,
              ]}
            />
            <Text style={Nextstyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
