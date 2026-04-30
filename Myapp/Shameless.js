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
import { Shamelessstyle } from "../Mystyle/shamelessstyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width, height } = Dimensions.get("window");

const lyrics = [
  { time: 6430, text: "Don't speak, no, don't try" },
  { time: 10230, text: "It's been a secret for the longest time" },
  { time: 13340, text: "Don't run (oh), no, don't hide" },
  { time: 17170, text: "Been running from it for the longest time" },
  { time: 19950, text: "So many mornings I woke up confused" },
  { time: 23190, text: "In my dreams, I do anything I want to you" },
  { time: 26580, text: "My emotions are naked, they're taking me out of my mind" },
  { time: 33540, text: "Right now I'm shameless" },
  { time: 37060, text: "Screamin' my lungs out for ya" },
  { time: 40300, text: "Not afraid to face it" },
  { time: 43670, text: "I need you more than I want to" },
  { time: 45580, text: "Need you more than I want to" },
  { time: 47310, text: "Show me you're shameless" },
  { time: 50470, text: "Write it on my neck, why don't ya?" },
  { time: 53900, text: "And I won't erase it" },
  { time: 57150, text: "I need you more than I want to" },
  { time: 58940, text: "Need you more than I want to" },
  { time: 60850, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 63670, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 67180, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 70540, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 73570, text: "So we're there" },
  { time: 75770, text: "Now it's real" },
  { time: 77190, text: "Now that you have me, do you want me still?" },
  { time: 79930, text: "My kisses are history, they go back a long time" },
  { time: 83430, text: "And I'm tired of loving somebody that's not mine" },
  { time: 86780, text: "So many mornings I woke up confused" },
  { time: 90060, text: "In my dreams, I do anything I want to you" },
  { time: 93620, text: "My emotions are naked, they're taking me out of my mind (mind)" },
  { time: 100770, text: "Right now I'm shameless" },
  { time: 104120, text: "Screamin' my lungs out for ya" },
  { time: 107460, text: "Not afraid to face it" },
  { time: 110600, text: "I need you more than I want to" },
  { time: 112470, text: "Need you more than I want to" },
  { time: 114230, text: "Show me you're shameless" },
  { time: 117460, text: "Write it on my neck, why don't ya?" },
  { time: 120760, text: "And I won't erase it" },
  { time: 124110, text: "I need you more than I want to" },
  { time: 125990, text: "Need you more than I want to" },
  { time: 127530, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 130720, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 134070, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 137420, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 140530, text: "There's just inches in between us" },
  { time: 143240, text: "I want you to give in, I want you to give in" },
  { time: 147130, text: "There is tension in between us" },
  { time: 149790, text: "I just wanna give in" },
  { time: 152200, text: "And I don't care if I'm forgiven" },
  { time: 154390, text: "Right now I'm shameless" },
  { time: 157560, text: "Screamin' my lungs out for ya" },
  { time: 160960, text: "Not afraid to face it" },
  { time: 164230, text: "I need you more than I want to" },
  { time: 166140, text: "Need you more than I want to" },
  { time: 167740, text: "Show me you're shameless" },
  { time: 171020, text: "Write it on my neck, why don't ya?" },
  { time: 174370, text: "And I won't erase it" },
  { time: 177580, text: "I need you more than I want to" },
  { time: 179400, text: "I need you more than I want to" },
  { time: 181740, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 184200, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 187570, text: "Nuh-uh, uh-uh, don't wanna do this now" },
  { time: 191060, text: "Nuh-uh, uh-uh, don't wanna do this now" }
];

export default function Shameless() {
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
    id: "22",
    source: require("../assets/photomusic/Shameless.png"),
    title: "Shameless",
    screen: "Shameless",
    audioFile: require("../assets/mp3/camila cabello - shameless  sped up tiktok remix - AD神 Music.mp3"),
    artist: "Camila Cabello",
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

  const [isRepeat, setIsRepeat] = useState(false);
  const isRepeatRef = useRef(isRepeat);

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

  useEffect(() => {
    isRepeatRef.current = isRepeat;
  }, [isRepeat]);

  // Toggle Repeat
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
          require("../assets/mp3/camila cabello - shameless  sped up tiktok remix - AD神 Music.mp3"),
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
    setCurrentLyric(lyrics[0].text);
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
    const songScreens = ["Luna","Tomada","Beleza","Avangard","Praia","Kamin","Blue","Smile","Impossible","Sweater","Alnacer","Maimes","Burn"];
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
        style={Shamelessstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Shamelessstyle.decorativeCircle,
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
            Shamelessstyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Shamelessstyle.header}>
          <TouchableOpacity style={Shamelessstyle.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Shamelessstyle.headerTitleContainer}>
            <Text style={Shamelessstyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Shamelessstyle.headerTitle}>Shameless</Text>
          </View>

          <TouchableOpacity
            style={Shamelessstyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[Shamelessstyle.content, { opacity: fadeAnim }]}>
          <View style={Shamelessstyle.mainContent}>
            {/* ส่วนบน: อัลบั้ม */}
            <View style={Shamelessstyle.albumContainer}>
              <View style={Shamelessstyle.albumShadow}>
                <Animated.Image
                  source={require("../assets/photomusic/Shameless.png")}
                  style={[
                    Shamelessstyle.albumArt,
                    {
                      transform: [{ rotate: rotateInterpolate }],
                    },
                  ]}
                  resizeMode="cover"
                />
              </View>
              <View style={Shamelessstyle.vinylCenter}>
                <View style={Shamelessstyle.vinylDot} />
              </View>
            </View>

            {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
            <View style={Shamelessstyle.songInfoSection}>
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
                <Text style={Shamelessstyle.songTitle}>Shameless</Text>
                <Text
                  style={[
                    Shamelessstyle.artist,
                    { fontSize: 19, fontWeight: "800" },
                  ]}
                >
                  (REMIX)
                </Text>
                <Text style={Shamelessstyle.artist}>Camila Cabello</Text>
              </Animated.View>

              {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
              <Animated.View
                style={[
                  Shamelessstyle.lyricOverlay,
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
                <Text style={Shamelessstyle.currentLyric}>{currentLyric}</Text>
              </Animated.View>
            </View>

            {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
            <View style={Shamelessstyle.controlsSection}>
              {/* สไลเดอร์ */}
              <View style={Shamelessstyle.progressContainer}>
                <Slider
                  style={Shamelessstyle.slider}
                  minimumValue={0}
                  maximumValue={duration}
                  value={position}
                  minimumTrackTintColor="#44008b"
                  maximumTrackTintColor="rgba(255,228,242,0.2)"
                  thumbTintColor="#ffe4f2"
                  thumbStyle={Shamelessstyle.thumbStyle}
                  onSlidingComplete={async (value) => {
                    if (soundRef.current) {
                      await soundRef.current.setPositionAsync(value);
                      const lyric = findCurrentLyric(value);
                      setCurrentLyric(lyric);
                    }
                  }}
                />

                <View style={Shamelessstyle.timeContainer}>
                  <Text style={Shamelessstyle.timeText}>
                    {formatTime(position)}
                  </Text>
                  <Text style={Shamelessstyle.timeText}>
                    {formatTime(duration)}
                  </Text>
                </View>
              </View>

              {/* ปุ่มควบคุม */}
              <View style={Shamelessstyle.controlsContainer}>
                <TouchableOpacity
                  style={Shamelessstyle.controlButton}
                  onPress={handleShuffle}
                >
                  <Ionicons
                    name="shuffle"
                    size={26}
                    color="rgba(255,255,255,0.7)"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Shamelessstyle.controlButton}
                  onPress={() => navigation.navigate("Alnacer")}
                >
                  <Ionicons name="play-skip-back" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    Shamelessstyle.playButton,
                    isLoading && Shamelessstyle.disabledButton,
                  ]}
                  onPress={togglePlayStop}
                  disabled={isLoading}
                >
                  <Animated.View
                    style={[
                      Shamelessstyle.playButtonInner,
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
                  style={Shamelessstyle.controlButton}
                  onPress={() => navigation.navigate("Maimes")}
                >
                  <Ionicons name="play-skip-forward" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Shamelessstyle.controlButton}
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
              <View style={Shamelessstyle.additionalControls}>
                <TouchableOpacity
                  style={Shamelessstyle.restartButton}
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
                  <Text style={Shamelessstyle.restartButtonText}>Restart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={Shamelessstyle.nowPlayingBar}>
          <View style={Shamelessstyle.nowPlayingIndicator}>
            <View
              style={[
                Shamelessstyle.playingDot,
                isPlaying && Shamelessstyle.playingDotActive,
              ]}
            />
            <Text style={Shamelessstyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
