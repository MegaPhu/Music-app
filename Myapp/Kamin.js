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
import { Kaminstyle } from "../Mystyle/kaminstyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from "@expo/vector-icons/AntDesign";
const { width, height } = Dimensions.get("window");

const lyrics = [
  { time: 690, text: "V kamine v shest' utra" },
  { time: 3920, text: "Fotografiya tvoya" },
  { time: 7700, text: "Goryat vospominaniya" },
  { time: 12430, text: "O tebe" },
  { time: 15400, text: "U kamina v shest' utra" },
  { time: 19480, text: "Razbitaya dusha" },
  { time: 23320, text: "I vse tvoi obeshchaniya" },
  { time: 27490, text: "Pustota" },
  { time: 30860, text: "V kamine v shest' utra" },
  { time: 34510, text: "Fotografiya tvoya" },
  { time: 38610, text: "Goryat vospominaniya" },
  { time: 42940, text: "O tebe" },
  { time: 45710, text: "U kamina v shest' utra" },
  { time: 49440, text: "Razbitaya dusha" },
  { time: 53070, text: "I vse tvoi obeshchaniya" },
  { time: 57880, text: "Pustota" },
  { time: 61820, text: "V kamine v shest' utra" },
  { time: 65100, text: "Tvoy mayak podaril mne bol'" },
  { time: 68120, text: "Ustal ya zhit', vse obidy taya" },
  { time: 72500, text: "Ukhodi, za soboy zakroy" },
  { time: 76110, text: "Skol'ko by ya ni prosil" },
  { time: 78540, text: "Nu ty zhe znala" },
  { time: 79590, text: "Chto menya teryala" },
  { time: 81410, text: "Ya bosikom po steklam" },
  { time: 82890, text: "Begal tak upryamo" },
  { time: 85080, text: "Yesli by ne tvoy milyy golosok" },
  { time: 88940, text: "Ya by upal, sdelav posledniy vzdokh" },
  { time: 92640, text: "I zvezdy mirno padali" },
  { time: 94810, text: "Kak budto dlya menya" },
  { time: 96480, text: "Ya kazhdyy raz zagadyval" },
  { time: 98590, text: "Tebya ne poteryat'" },
  { time: 100490, text: "No bol'she ne mogu" },
  { time: 101510, text: "Ya prosto muchayu sebya" },
  { time: 103060, text: "Teper' ty bol'she ne moya" },
  { time: 107120, text: "V kamine v shest' utra" },
  { time: 110580, text: "Fotografiya tvoya" },
  { time: 114720, text: "Goryat vospominaniya" },
  { time: 118640, text: "O tebe" },
  { time: 122340, text: "U kamina v shest' utra" },
  { time: 125540, text: "Razbitaya dusha" },
  { time: 130050, text: "I vse tvoi obeshchaniya" },
  { time: 134300, text: "Pustota" },
  { time: 137200, text: "V kamine v shest' utra" },
  { time: 140750, text: "Fotografiya tvoya" },
  { time: 144740, text: "Goryat vospominaniya" },
  { time: 149210, text: "O tebe" },
  { time: 152830, text: "U kamina v shest' utra" },
  { time: 156170, text: "Razbitaya dusha" },
  { time: 160260, text: "I vse tvoi obeshchaniya" },
  { time: 164350, text: "Pustota" },
];

export default function Kamin() {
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
    id: "16",
    source: require("../assets/photomusic/Kamin.png"),
    title: "Kamin",
    screen: "Kamin",
    audioFile: require("../assets/mp3/EMIN feat. JONY - КАМИН - EminOfficial.mp3"),
    artist: "EMIN feat. JONY",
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
          require("../assets/mp3/EMIN feat. JONY - КАМИН - EminOfficial.mp3"),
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
    const songScreens = ["Luna","Tomada","Beleza","Avangard","Praia","Blue","Smile","Impossible","Sweater","Alnacer","Shameless","Maimes","Burn"];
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
        style={Kaminstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Kaminstyle.decorativeCircle,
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
            Kaminstyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Kaminstyle.particle1} />
        <View style={Kaminstyle.particle2} />
        <View style={Kaminstyle.particle3} />

        <View style={Kaminstyle.header}>
          <TouchableOpacity style={Kaminstyle.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Kaminstyle.headerTitleContainer}>
            <Text style={Kaminstyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Kaminstyle.headerTitle}>Kamin</Text>
          </View>

          <TouchableOpacity
            style={Kaminstyle.menuButton}
            onPress={() => toggleFavorite(songData)}
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"}
            />
          </TouchableOpacity>
        </View>

       <Animated.View style={[Kaminstyle.content, { opacity: fadeAnim }]}>
                 <View style={Kaminstyle.mainContent}>
                   {/* ส่วนบน: อัลบั้ม */}
                   <View style={Kaminstyle.albumContainer}>
                     <View style={Kaminstyle.albumShadow}>
                       <Animated.Image
                         source={require("../assets/photomusic/Kamin.png")}
                         style={[
                           Kaminstyle.albumArt,
                           {
                             transform: [{ rotate: rotateInterpolate }],
                           },
                         ]}
                         resizeMode="cover"
                       />
                     </View>
                     <View style={Kaminstyle.vinylCenter}>
                       <View style={Kaminstyle.vinylDot} />
                     </View>
                   </View>
       
                   {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
                   <View style={Kaminstyle.songInfoSection}>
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
                       <Text style={Kaminstyle.songTitle}>Kamin</Text>
                       <Text style={Kaminstyle.artist}>EMIN feat. JONY</Text>
                     </Animated.View>
       
                     {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
                     <Animated.View
                       style={[
                         Kaminstyle.lyricOverlay,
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
                       <Text style={Kaminstyle.currentLyric}>{currentLyric}</Text>
                     </Animated.View>
                   </View>
       
                   {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
                   <View style={Kaminstyle.controlsSection}>
                     {/* สไลเดอร์ */}
                     <View style={Kaminstyle.progressContainer}>
                       <Slider
                         style={Kaminstyle.slider}
                         minimumValue={0}
                         maximumValue={duration}
                         value={position}
                         minimumTrackTintColor="#44008b"
                         maximumTrackTintColor="rgba(255,228,242,0.2)"
                         thumbTintColor="#ffe4f2"
                         thumbStyle={Kaminstyle.thumbStyle}
                         onSlidingComplete={async (value) => {
                           if (soundRef.current) {
                             await soundRef.current.setPositionAsync(value);
                             const lyric = findCurrentLyric(value);
                             setCurrentLyric(lyric);
                           }
                         }}
                       />
       
                       <View style={Kaminstyle.timeContainer}>
                         <Text style={Kaminstyle.timeText}>
                           {formatTime(position)}
                         </Text>
                         <Text style={Kaminstyle.timeText}>
                           {formatTime(duration)}
                         </Text>
                       </View>
                     </View>
       
                     {/* ปุ่มควบคุม */}
                     <View style={Kaminstyle.controlsContainer}>
                       <TouchableOpacity
                         style={Kaminstyle.controlButton}
                         onPress={handleShuffle}
                       >
                         <Ionicons
                           name="shuffle"
                           size={26}
                           color="rgba(255,255,255,0.7)"
                         />
                       </TouchableOpacity>
       
                       <TouchableOpacity
                         style={Kaminstyle.controlButton}
                         onPress={() => navigation.navigate("Praia")}
                       >
                         <Ionicons name="play-skip-back" size={28} color="#fff" />
                       </TouchableOpacity>
       
                       <TouchableOpacity
                         style={[
                           Kaminstyle.playButton,
                           isLoading && Kaminstyle.disabledButton,
                         ]}
                         onPress={togglePlayStop}
                         disabled={isLoading}
                       >
                         <Animated.View
                           style={[
                             Kaminstyle.playButtonInner,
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
                         style={Kaminstyle.controlButton}
                         onPress={() => navigation.navigate("Blue")}
                       >
                         <Ionicons name="play-skip-forward" size={28} color="#fff" />
                       </TouchableOpacity>
       
                       <TouchableOpacity
                         style={Kaminstyle.controlButton}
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
                     <View style={Kaminstyle.additionalControls}>
                       <TouchableOpacity
                         style={Kaminstyle.restartButton}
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
                         <Text style={Kaminstyle.restartButtonText}>Restart</Text>
                       </TouchableOpacity>
                     </View>
                   </View>
                 </View>
               </Animated.View>

        <View style={Kaminstyle.nowPlayingBar}>
          <View style={Kaminstyle.nowPlayingIndicator}>
            <View
              style={[
                Kaminstyle.playingDot,
                isPlaying && Kaminstyle.playingDotActive,
              ]}
            />
            <Text style={Kaminstyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
