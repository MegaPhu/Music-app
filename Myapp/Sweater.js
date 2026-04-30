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
import { Sweaterstyle } from "../Mystyle/sweaterstyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width, height } = Dimensions.get("window");

// ข้อมูลเนื้อร้องตามเวลา
const lyrics = [
  { time: 0, text: "All I am is a man" },
  { time: 3500, text: "I want the world" },
  { time: 5500, text: "in my hands" },
  { time: 7000, text: "I hate the beach" },
  { time: 9000, text: "But I stand" },
  { time: 10650, text: "in California with my toes in the sand" },
  { time: 14000, text: "Use the sleeves of my sweater" },
  { time: 16000, text: "Let's have an adventure" },
  { time: 18000, text: "Head in the clouds" },
  { time: 19000, text: "but my gravity's centered" },
  { time: 21000, text: "Touch my neck" },
  { time: 23000, text: "and I'll touch yours" },
  { time: 25000, text: "You in those little high waisted shorts" },
  { time: 28500, text: "oh~" },
  { time: 29500, text: "She knows what I think about" },
  { time: 32000, text: "what I think about" },
  { time: 33000, text: "One love, two mouths" },
  { time: 35000, text: "One love, one house" },
  { time: 36500, text: "No shirt, no blouse" },
  { time: 38040, text: "Just us, you find out" },
  { time: 40000, text: "Nothing that wouldn't wanna tell you about no" },
  { time: 42500, text: "'Cause it's too" },
  { time: 43500, text: "cold whoa" },
  { time: 46020, text: "For you here" },
  { time: 48490, text: "and now So let me" },
  { time: 50870, text: "hold whoa" },
  { time: 53500, text: "Both your hands in the holes of my sweater" },
  { time: 57500, text: "And if I may just take your breath away" },
  { time: 59500, text: "I don't mind if there's not much to say" },
  { time: 61000, text: "Sometimes the silence guides our minds" },
  { time: 63000, text: "To move to a place so far away" },
  { time: 65000, text: "The goosebumps start to raise" },
  { time: 66500, text: "The minute that my left hand meets your waist" },
  { time: 69000, text: "And then I watch your face" },
  { time: 70000, text: "Put my finger on your tongue" },
  { time: 71000, text: "'Cause you love the taste" },
  { time: 71800, text: "yeah" },
  { time: 72500, text: "These hearts adore," },
  { time: 73500, text: "Every other beat the other one beats for" },
  { time: 75500, text: "Inside this place is warm" },
  { time: 77000, text: "Outside it starts to pour" },
  { time: 80000, text: "Coming down" },
  { time: 81000, text: "One love, two mouths" },
  { time: 82500, text: "One love, one house" },
  { time: 84000, text: "No shirt, no blouse" },
  { time: 86000, text: "Just us, you find out" },
  { time: 88000, text: "Nothing that I wouldn't wanna tell you about" },
  { time: 90500, text: "no no no"},
  { time: 92000, text: "'Cause it's too" },
  { time: 93000, text: "cold whoa" },
  { time: 96000, text: "For you here" },
  { time: 98500, text: "And now" },
  { time: 99500, text: "So let me" },
  { time: 100500, text: "hold whoa" },
  { time: 103000, text: "Both your hands in" },
  { time: 105500, text: "the holes of my sweater" },
  { time: 106500, text: "'Cause it's too" },
  { time: 107500, text: "cold whoa" },
  { time: 110000, text: "For you here" },
  { time: 112500, text: "and now" },
  { time: 113500, text: "So let me" },
  { time: 114500, text: "hold whoa" },
  { time: 117000, text: "Both your hands in" },
  { time: 119500, text: "the holes of my sweater" },
  { time: 122500, text: "Whoa, whoa" },
  { time: 124000, text: "Whoa, whoa, whoa" },
  { time: 125500, text: "Whoa, whoa, whoa" },
  { time: 127000, text: "Whoa, whoa" },
  { time: 129500, text: "Whoa, whoa, whoa" },
  { time: 149000, text: "'Cause it's too" },
  { time: 150000, text: "Cold whoa" },
  { time: 152500, text: "For you here" },
  { time: 155000, text: "and now" },
  { time: 156000, text: "So let me" },
  { time: 157000, text: "hold whoa" },
  { time: 159500, text: "Both your hands in" },
  { time: 162000, text: "the holes of my sweater" },
  { time: 163000, text: "'Cause it's too" },
  { time: 164000, text: "Cold whoa" },
  { time: 166500, text: "For you here" },
  { time: 169000, text: "and now" },
  { time: 170000, text: "So let me" },
  { time: 171000, text: "hold whoa" },
  { time: 173500, text: "Both your hands in" },
  { time: 176000, text: "the holes of my sweater" }
];

export default function Sweater() {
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
    id: "20",
    title: "Sweater Weather",
    artist: "The Neighbourhood",
    source: require("../assets/photomusic/Sweater Weather.png"),
    audioFile: require("../assets/mp3/Nightcore - Sweater Weather (Female Version) - Zen - Kun.mp3"),
    screen: "Sweater",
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
          await soundRef.current.stopAsync();
          await soundRef.current.setPositionAsync(0);
          await soundRef.current.playAsync();
          setIsPlaying(true);
          setCurrentLyric(lyrics[0].text); // ใช้เนื้อร้องแรกแทน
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
          require("../assets/mp3/Nightcore - Sweater Weather (Female Version) - Zen - Kun.mp3"),
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );
        soundRef.current = newSound;

        //  อัปเดตเนื้อเพลงทันทีตอนเริ่มเล่น
        const status = await newSound.getStatusAsync();
        const initialLyric =
          findCurrentLyric(status.positionMillis || 0) || lyrics[0].text;
        setCurrentLyric(initialLyric);

        setIsPlaying(true);
      } else if (isPlaying) {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
      } else {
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
    const songScreens = ["Luna","Tomada","Beleza","Avangard","Praia","Kamin","Blue","Smile","Impossible","Alnacer","Shameless","Maimes","Burn"];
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
        style={Sweaterstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Sweaterstyle.decorativeCircle,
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
            Sweaterstyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Sweaterstyle.particle1} />
        <View style={Sweaterstyle.particle2} />
        <View style={Sweaterstyle.particle3} />

        <View style={Sweaterstyle.header}>
          <TouchableOpacity
            style={Sweaterstyle.backButton}
            onPress={handleBack}
          >
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Sweaterstyle.headerTitleContainer}>
            <Text style={Sweaterstyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Sweaterstyle.headerTitle}>Sweater Weather</Text>
          </View>

          <TouchableOpacity
            style={Sweaterstyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[Sweaterstyle.content, { opacity: fadeAnim }]}>
          <View style={Sweaterstyle.mainContent}>
            {/* ส่วนบน: อัลบั้ม */}
            <View style={Sweaterstyle.albumContainer}>
              <View style={Sweaterstyle.albumShadow}>
                <Animated.Image
                  source={require("../assets/photomusic/Sweater Weather.png")}
                  style={[
                    Sweaterstyle.albumArt,
                    {
                      transform: [{ rotate: rotateInterpolate }],
                    },
                  ]}
                  resizeMode="cover"
                />
              </View>
              <View style={Sweaterstyle.vinylCenter}>
                <View style={Sweaterstyle.vinylDot} />
              </View>
            </View>

            {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
            <View style={Sweaterstyle.songInfoSection}>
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
                <Text style={Sweaterstyle.songTitle}>Sweater Weather</Text>
                <Text
                  style={[
                    Sweaterstyle.artist,
                    { fontSize: 19, fontWeight: "800" },
                  ]}
                >
                  (Female Version)
                </Text>
                <Text style={Sweaterstyle.artist}>The Neighbourhood</Text>
              </Animated.View>

              {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
              <Animated.View
                style={[
                  Sweaterstyle.lyricOverlay,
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
                <Text style={Sweaterstyle.currentLyric}>{currentLyric}</Text>
              </Animated.View>
            </View>

            {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
            <View style={Sweaterstyle.controlsSection}>
              {/* สไลเดอร์ */}
              <View style={Sweaterstyle.progressContainer}>
                <Slider
                  style={Sweaterstyle.slider}
                  minimumValue={0}
                  maximumValue={duration}
                  value={position}
                  minimumTrackTintColor="#44008b"
                  maximumTrackTintColor="rgba(255,228,242,0.2)"
                  thumbTintColor="#ffe4f2"
                  thumbStyle={Sweaterstyle.thumbStyle}
                  onSlidingComplete={async (value) => {
                    if (soundRef.current) {
                      await soundRef.current.setPositionAsync(value);
                      const lyric = findCurrentLyric(value);
                      setCurrentLyric(lyric);
                    }
                  }}
                />

                <View style={Sweaterstyle.timeContainer}>
                  <Text style={Sweaterstyle.timeText}>{formatTime(position)}</Text>
                  <Text style={Sweaterstyle.timeText}>{formatTime(duration)}</Text>
                </View>
              </View>

              {/* ปุ่มควบคุม */}
              <View style={Sweaterstyle.controlsContainer}>
                <TouchableOpacity
                  style={Sweaterstyle.controlButton}
                  onPress={handleShuffle}
                >
                  <Ionicons
                    name="shuffle"
                    size={26}
                    color="rgba(255,255,255,0.7)"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Sweaterstyle.controlButton}
                  onPress={() => navigation.navigate("Impossible")}
                >
                  <Ionicons name="play-skip-back" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    Sweaterstyle.playButton,
                    isLoading && Sweaterstyle.disabledButton,
                  ]}
                  onPress={togglePlayStop}
                  disabled={isLoading}
                >
                  <Animated.View
                    style={[
                      Sweaterstyle.playButtonInner,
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
                  style={Sweaterstyle.controlButton}
                  onPress={() => navigation.navigate("Alnacer")}
                >
                  <Ionicons name="play-skip-forward" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Sweaterstyle.controlButton}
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
              <View style={Sweaterstyle.additionalControls}>
                <TouchableOpacity
                  style={Sweaterstyle.restartButton}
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
                  <Text style={Sweaterstyle.restartButtonText}>Restart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={Sweaterstyle.nowPlayingBar}>
          <View style={Sweaterstyle.nowPlayingIndicator}>
            <View
              style={[
                Sweaterstyle.playingDot,
                isPlaying && Sweaterstyle.playingDotActive,
              ]}
            />
            <Text style={Sweaterstyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
