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
import { Maimesstyle } from "../Mystyle/maimesstyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width, height } = Dimensions.get("window");

// ข้อมูลเนื้อร้องตามเวลา
const lyrics = [
  { time: 9720, text: "J'ai retrouvé le sourire quand j'ai vu le bout du tunnel" },
  { time: 13820, text: "Où nous mènera ce jeu du mâle et de la femelle?" },
  { time: 19620, text: "Du mâle et de la femelle" },
  { time: 21850, text: "On était tellement complices, on a brisé nos complexes" },
  { time: 26100, text: "Pour te faire comprendre, t'avais juste à lever le cil" },
  { time: 32830, text: "T'avais juste à lever le cil" },
  { time: 34090, text: "J'étais prêt à graver ton image à l'encre noire sous mes paupières" },
  { time: 39600, text: "Afin de te voir, même dans un sommeil éternel" },
  { time: 46030, text: "Même dans un sommeil éternel" },
  { time: 47710, text: "Même dans un sommeil éternel" },
  { time: 53080, text: "J'étais censé t'aimer, mais j'ai vu l'averse" },
  { time: 57340, text: "J'ai cligné des yeux, tu n'étais plus la même" },
  { time: 61410, text: "Est-ce que je t'aime? J'sais pas si je t'aime" },
  { time: 67710, text: "Est-ce que tu m'aimes? J'sais pas si je t'aime" },
  { time: 66000, text: "J'étais censé t'aimer, mais j'ai vu l'averse" },
  { time: 70370, text: "J'ai cligné des yeux, tu n'étais plus la même" },
  { time: 75100, text: "Est-ce que je t'aime? J'sais pas si je t'aime" },
  { time: 79100, text: "Est-ce que tu m'aimes? J'sais pas si je t'aime" },
  { time: 88000, text: "Pour t'éviter de souffrir, j'n'avais qu'à te dire \"je t'aime\"" },
  { time: 92140, text: "Ça m'a fait mal de t'faire mal, je n'ai jamais autant souffert" },
  { time: 98510, text: "Je n'ai jamais autant souffert" },
  { time: 101000, text: "Quand j't'ai mis la bague au doigt, j'me suis passé les bracelets" },
  { time: 105480, text: "Pendant ce temps, le temps passe, et je subis tes balivernes" },
  { time: 111980, text: "Et je subis tes balivernes" },
  { time: 113480, text: "J'étais prêt à graver ton image à l'encre noire sous mes paupières" },
  { time: 119200, text: "Afin de te voir, même dans un sommeil éternel" },
  { time: 125040, text: "Même dans un sommeil éternel" },
  { time: 132100, text: "J'étais censé t'aimer, mais j'ai vu l'averse" },
  { time: 136980, text: "J'ai cligné des yeux, tu n'étais plus la même" },
  { time: 140640, text: "Est-ce que je t'aime? J'sais pas si je t'aime" },
  { time: 145330, text: "Est-ce que tu m'aimes? J'sais pas si je t'aime" },
  { time: 149520, text: "J'étais censé t'aimer, mais j'ai vu l'averse" },
  { time: 154480, text: "J'ai cligné des yeux, tu n'étais plus la même" },
  { time: 158310, text: "Est-ce que je t'aime? J'sais pas si je t'aime" },
  { time: 162540, text: "Est-ce que tu m'aimes? J'sais pas si je t'aime" },
  { time: 173870, text: "J'sais pas si je t'aime" },
  { time: 183530, text: "Je m'suis fais mal en m'envolant, j'n'avais pas vu l'plafond de verre" },
  { time: 187920, text: "Tu me trouverais ennuyeux si je t'aimais à ta manière" },
  { time: 194500, text: "Si je t'aimais à ta manière" },
  { time: 202070, text: "J'étais censé t'aimer, mais j'ai vu l'averse" },
  { time: 206900, text: "J'ai cligné des yeux, tu n'étais plus la même" },
  { time: 211430, text: "Est-ce que je t'aime? J'sais pas si je t'aime" },
  { time: 215070, text: "Est-ce que tu m'aimes? J'sais pas si je t'aime" },
  { time: 219590, text: "J'étais censé t'aimer, mais j'ai vu l'averse" },
  { time: 224540, text: "J'ai cligné des yeux, tu n'étais plus la même" },
  { time: 228930, text: "Est-ce que je t'aime? J'sais pas si je t'aime" },
  { time: 243550, text: "J'sais pas si je t'aime" },
  { time: 251540, text: "J'sais pas si je t'aime" }
];

export default function Maimes() {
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
    id: "23",
    source: require("../assets/photomusic/Est-ce que tu maimes.png"),
    title: "Est-ce que tu m'aimes ?",
    screen: "Maimes",
    audioFile: require("../assets/mp3/Est-ce que tu m'aimes  (Slowed) - GIMS.mp3"),
    artist: "· GIMS",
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
          require("../assets/mp3/Est-ce que tu m'aimes  (Slowed) - GIMS.mp3"),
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
    const songScreens = ["Luna","Tomada","Beleza","Avangard","Praia","Kamin","Blue","Smile","Impossible","Sweater","Alnacer","Shameless","Burn"];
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
        style={Maimesstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Maimesstyle.decorativeCircle,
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
            Maimesstyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Maimesstyle.header}>
          <TouchableOpacity style={Maimesstyle.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Maimesstyle.headerTitleContainer}>
            <Text style={Maimesstyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Maimesstyle.headerTitle}>Est-ce que tu m'aimes ?</Text>
          </View>

          <TouchableOpacity
            style={Maimesstyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[Maimesstyle.content, { opacity: fadeAnim }]}>
          <View style={Maimesstyle.mainContent}>
            {/* ส่วนบน: อัลบั้ม */}
            <View style={Maimesstyle.albumContainer}>
              <View style={Maimesstyle.albumShadow}>
                <Animated.Image
                  source={require("../assets/photomusic/Est-ce que tu maimes.png")}
                  style={[
                    Maimesstyle.albumArt,
                    {
                      transform: [{ rotate: rotateInterpolate }],
                    },
                  ]}
                  resizeMode="cover"
                />
              </View>
              <View style={Maimesstyle.vinylCenter}>
                <View style={Maimesstyle.vinylDot} />
              </View>
            </View>

            {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
            <View style={Maimesstyle.songInfoSection}>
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
                <Text style={Maimesstyle.songTitle}>Est-ce Que Tu M'aimes?</Text>
                <Text
                  style={[
                    Maimesstyle.artist,
                    { fontSize: 19, fontWeight: "800" },
                  ]}
                >
                  (SLOWED)
                </Text>
                <Text style={Maimesstyle.artist}>· GIMS</Text>
              </Animated.View>

              {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
              <Animated.View
                style={[
                  Maimesstyle.lyricOverlay,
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
                <Text style={Maimesstyle.currentLyric}>{currentLyric}</Text>
              </Animated.View>
            </View>

            {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
            <View style={Maimesstyle.controlsSection}>
              {/* สไลเดอร์ */}
              <View style={Maimesstyle.progressContainer}>
                <Slider
                  style={Maimesstyle.slider}
                  minimumValue={0}
                  maximumValue={duration}
                  value={position}
                  minimumTrackTintColor="#44008b"
                  maximumTrackTintColor="rgba(255,228,242,0.2)"
                  thumbTintColor="#ffe4f2"
                  thumbStyle={Maimesstyle.thumbStyle}
                  onSlidingComplete={async (value) => {
                    if (soundRef.current) {
                      await soundRef.current.setPositionAsync(value);
                      const lyric = findCurrentLyric(value);
                      setCurrentLyric(lyric);
                    }
                  }}
                />

                <View style={Maimesstyle.timeContainer}>
                  <Text style={Maimesstyle.timeText}>
                    {formatTime(position)}
                  </Text>
                  <Text style={Maimesstyle.timeText}>
                    {formatTime(duration)}
                  </Text>
                </View>
              </View>

              {/* ปุ่มควบคุม */}
              <View style={Maimesstyle.controlsContainer}>
                <TouchableOpacity
                  style={Maimesstyle.controlButton}
                  onPress={handleShuffle}
                >
                  <Ionicons
                    name="shuffle"
                    size={26}
                    color="rgba(255,255,255,0.7)"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Maimesstyle.controlButton}
                  onPress={() => navigation.navigate("Shameless")}
                >
                  <Ionicons name="play-skip-back" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    Maimesstyle.playButton,
                    isLoading && Maimesstyle.disabledButton,
                  ]}
                  onPress={togglePlayStop}
                  disabled={isLoading}
                >
                  <Animated.View
                    style={[
                      Maimesstyle.playButtonInner,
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
                  style={Maimesstyle.controlButton}
                  onPress={() => navigation.navigate("Burn")}
                >
                  <Ionicons name="play-skip-forward" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Maimesstyle.controlButton}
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
              <View style={Maimesstyle.additionalControls}>
                <TouchableOpacity
                  style={Maimesstyle.restartButton}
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
                  <Text style={Maimesstyle.restartButtonText}>Restart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={Maimesstyle.nowPlayingBar}>
          <View style={Maimesstyle.nowPlayingIndicator}>
            <View
              style={[
                Maimesstyle.playingDot,
                isPlaying && Maimesstyle.playingDotActive,
              ]}
            />
            <Text style={Maimesstyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
