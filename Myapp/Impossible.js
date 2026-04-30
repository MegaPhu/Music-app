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
import { Impossiblestyle } from "../Mystyle/Impossiblestyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";

const { width, height } = Dimensions.get("window");

const lyrics = [
  { time: 11220, text: "I remember years ago" },
  { time: 13810, text: "Someone told me I should take" },
  { time: 16660, text: "Caution when it comes to love" },
  { time: 19560, text: "I did" },
  { time: 22150, text: "And you were strong and I was not" },
  { time: 25310, text: "My illusion, my mistake" },
  { time: 28270, text: "I was careless I forgot" },
  { time: 31020, text: "I did" },
  { time: 33090, text: "And now" },
  { time: 34730, text: "When all is done there is nothing to say" },
  { time: 37620, text: "You have gone and so effortlessly" },
  { time: 40370, text: "You have won you can go ahead" },
  { time: 42490, text: "Tell them, tell them all I know now" },
  { time: 46500, text: "Shout it from the roof tops" },
  { time: 49410, text: "Write it on the sky line" },
  { time: 52120, text: "All we had is gone now" },
  { time: 55020, text: "Tell them I was happy" },
  { time: 57700, text: "And my heart is broken" },
  { time: 60690, text: "All my scars are open" },
  { time: 63460, text: "Tell them what I hoped would be" },
  { time: 66660, text: "Impossible, impossible" },
  { time: 72340, text: "Impossible, impossible" },
  { time: 79010, text: "Falling out of love is hard" },
  { time: 81970, text: "Falling for betrayal is worse" },
  { time: 84710, text: "Broken trust and broken hearts" },
  { time: 87520, text: "I know" },
  { time: 89140, text: "I know" },
  { time: 90240, text: "And thinking all you need is there" },
  { time: 93110, text: "Building faith on love and words" },
  { time: 96050, text: "Empty promises we'll wear" },
  { time: 98780, text: "I know" },
  { time: 100330, text: "I know and now" },
  { time: 102460, text: "When all is done there is nothing to say" },
  { time: 105250, text: "And if you're done with embarrassing me" },
  { time: 108090, text: "On your own you can go ahead" },
  { time: 110120, text: "Tell them, tell them all I know now" },
  { time: 114260, text: "Shout it from the roof tops" },
  { time: 117270, text: "Write it on the sky line" },
  { time: 119650, text: "All we had is gone now" },
  { time: 122660, text: "Tell them I was happy" },
  { time: 125400, text: "And my heart is broken" },
  { time: 128370, text: "All my scars are open" },
  { time: 131240, text: "Tell them what I hoped would be" },
  { time: 134400, text: "Impossible, impossible" },
  { time: 140080, text: "Impossible, impossible" },
  { time: 146850, text: "I remember years ago" },
  { time: 149520, text: "Someone told me I should take" },
  { time: 152400, text: "Caution when it comes to love" },
  { time: 155450, text: "I did" },
  { time: 157910, text: "Tell them all I know now" },
  { time: 160870, text: "Shout it from the roof tops" },
  { time: 163710, text: "Write it on the sky line" },
  { time: 168260, text: "All we had is gone now" },
  { time: 171080, text: "Tell them I was happy" },
  { time: 174090, text: "And my heart is broken" },
  { time: 176870, text: "Oh, what I hoped would be" },
  { time: 181300, text: "Impossible, impossible" },
  { time: 184040, text: "Impossible, impossible" },
  { time: 186710, text: "Impossible, impossible" },
  { time: 192310, text: "Impossible, impossible" },
  { time: 195580, text: "Impossible, impossible" },
  { time: 198010, text: "Impossible, impossible" }
];

export default function Impossible() {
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
    id: "19",
    source: require("../assets/photomusic/Impossible.png"),
    title: "Impossible",
    screen: "Impossible",
    audioFile: require("../assets/mp3/James Arthur - Impossible (Lyrics) - Taj Tracks.mp3"),
    artist: "James Arthur",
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
          require("../assets/mp3/James Arthur - Impossible (Lyrics) - Taj Tracks.mp3"),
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

  const handleShuffle = () => {
    const songScreens = ["Luna","Tomada","Beleza","Avangard","Praia","Kamin","Blue","Smile","Sweater","Alnacer","Shameless","Maimes","Burn"];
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
        style={Impossiblestyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Impossiblestyle.decorativeCircle,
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
            Impossiblestyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Impossiblestyle.header}>
          <TouchableOpacity style={Impossiblestyle.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Impossiblestyle.headerTitleContainer}>
            <Text style={Impossiblestyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Impossiblestyle.headerTitle}>Impossible</Text>
          </View>

          <TouchableOpacity
            style={Impossiblestyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

        <Animated.View style={[Impossiblestyle.content, { opacity: fadeAnim }]}>
          <View style={Impossiblestyle.mainContent}>
            {/* ส่วนบน: อัลบั้ม */}
            <View style={Impossiblestyle.albumContainer}>
              <View style={Impossiblestyle.albumShadow}>
                <Animated.Image
                  source={require("../assets/photomusic/Impossible.png")}
                  style={[
                    Impossiblestyle.albumArt,
                    {
                      transform: [{ rotate: rotateInterpolate }],
                    },
                  ]}
                  resizeMode="cover"
                />
              </View>
              <View style={Impossiblestyle.vinylCenter}>
                <View style={Impossiblestyle.vinylDot} />
              </View>
            </View>

            {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
            <View style={Impossiblestyle.songInfoSection}>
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
                <Text style={Impossiblestyle.songTitle}>Impossible</Text>
                <Text style={Impossiblestyle.artist}>
                  James Arthur
                </Text>
              </Animated.View>

              {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
              <Animated.View
                style={[
                  Impossiblestyle.lyricOverlay,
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
                <Text style={Impossiblestyle.currentLyric}>{currentLyric}</Text>
              </Animated.View>
            </View>

            {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
            <View style={Impossiblestyle.controlsSection}>
              {/* สไลเดอร์ */}
              <View style={Impossiblestyle.progressContainer}>
                <Slider
                  style={Impossiblestyle.slider}
                  minimumValue={0}
                  maximumValue={duration}
                  value={position}
                  minimumTrackTintColor="#44008b"
                  maximumTrackTintColor="rgba(255,228,242,0.2)"
                  thumbTintColor="#ffe4f2"
                  thumbStyle={Impossiblestyle.thumbStyle}
                  onSlidingComplete={async (value) => {
                    if (soundRef.current) {
                      await soundRef.current.setPositionAsync(value);
                      const lyric = findCurrentLyric(value);
                      setCurrentLyric(lyric);
                    }
                  }}
                />

                <View style={Impossiblestyle.timeContainer}>
                  <Text style={Impossiblestyle.timeText}>
                    {formatTime(position)}
                  </Text>
                  <Text style={Impossiblestyle.timeText}>
                    {formatTime(duration)}
                  </Text>
                </View>
              </View>

              {/* ปุ่มควบคุม */}
              <View style={Impossiblestyle.controlsContainer}>
                <TouchableOpacity
                  style={Impossiblestyle.controlButton}
                  onPress={handleShuffle}
                >
                  <Ionicons
                    name="shuffle"
                    size={26}
                    color="rgba(255,255,255,0.7)"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Impossiblestyle.controlButton}
                  onPress={() => navigation.navigate("Smile")}
                >
                  <Ionicons name="play-skip-back" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    Impossiblestyle.playButton,
                    isLoading && Impossiblestyle.disabledButton,
                  ]}
                  onPress={togglePlayStop}
                  disabled={isLoading}
                >
                  <Animated.View
                    style={[
                      Impossiblestyle.playButtonInner,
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
                  style={Impossiblestyle.controlButton}
                  onPress={() => navigation.navigate("Sweater")}
                >
                  <Ionicons name="play-skip-forward" size={28} color="#fff" />
                </TouchableOpacity>

                <TouchableOpacity
                  style={Impossiblestyle.controlButton}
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
              <View style={Impossiblestyle.additionalControls}>
                <TouchableOpacity
                  style={Impossiblestyle.restartButton}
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
                  <Text style={Impossiblestyle.restartButtonText}>Restart</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Animated.View>

        <View style={Impossiblestyle.nowPlayingBar}>
          <View style={Impossiblestyle.nowPlayingIndicator}>
            <View
              style={[
                Impossiblestyle.playingDot,
                isPlaying && Impossiblestyle.playingDotActive,
              ]}
            />
            <Text style={Impossiblestyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
