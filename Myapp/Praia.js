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
import { useFavorite } from '../contexts/FavoriteContext';
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { Praiastyle } from "../Mystyle/praiastyle";
import { Audio } from "expo-av";
import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import AntDesign from '@expo/vector-icons/AntDesign';
const { width, height } = Dimensions.get("window");

const lyrics = [
  { time: 50, text: "Quero ver você mexer" },
  { time: 2160, text: "Quero ver tu vim sentar" },
  { time: 4680, text: "Nós é cria de favela" },
  { time: 6970, text: "Vem pra nós pra namorar (oh, me siento)" },
  { time: 8460, text: "Oh, me siento libre" },
  { time: 13670, text: "Oh, me siento libre" },
  { time: 18560, text: "Oh, me siento libre" },
  { time: 23320, text: "Oh, me siento libre" },
  { time: 28110, text: "Oh, me siento libre" },
  { time: 29650, text: "Quero ver você mexer" },
  { time: 31750, text: "Quero ver tu vim sentar" },
  { time: 33880, text: "Nós é cria de favela" },
  { time: 36250, text: "Vem pra nós, pra namorar" },
  { time: 38890, text: "Quero ver você mexer" },
  { time: 41620, text: "Quero ver tu vim sentar" },
  { time: 43880, text: "Nós é cria de favela" },
  { time: 46030, text: "Vem pra nós, pra namorar (oh, me siento libre)" },
  { time: 58780, text: "Quero ver você mexer" },
  { time: 60550, text: "Quero ver tu vim sentar" },
  { time: 62930, text: "Nós é cria de favela" },
  { time: 65170, text: "Vem pra nós pra namorar (oh, me siento)" },
  { time: 66770, text: "(Oh, me siento libre)" },
  { time: 71950, text: "Oh, me siento libre" },
  { time: 76960, text: "Oh, me siento libre" },
  { time: 81760, text: "Oh, me siento libre" },
  { time: 86650, text: "Oh, me siento libre" },
  { time: 88960, text: "Quero ver você mexer" },
  { time: 90420, text: "Quero ver tu vim sentar" },
  { time: 92290, text: "Nós é cria de favela" },
  { time: 94730, text: "Vem pra nós pra namorar" },
  { time: 97350, text: "Quero ver você mexer" },
  { time: 100000, text: "Quero ver tu vim sentar" },
  { time: 102080, text: "Nós é cria de favela" },
  { time: 104530, text: "Vem pra nós pra namorar (oh, me siento libre)" }
];

export default function Praia() {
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
      id: "15",
      source: require("../assets/photomusic/Amor_Na_Praia.png"),
      title: "Amor Na Praia",
      screen: "Praia",
      audioFile: require("../assets/mp3/Amor Na Praia (Super Slowed) - Flame Runner.mp3"),
      artist: "Flame Runner",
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
          isInteraction: false,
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
          require("../assets/mp3/Amor Na Praia (Super Slowed) - Flame Runner.mp3"),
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
    const songScreens = ["Luna","Tomada","Beleza","Avangard","Kamin","Blue","Smile","Impossible","Sweater","Alnacer","Shameless","Maimes","Burn"];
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
        style={Praiastyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <View
          style={[
            Praiastyle.decorativeCircle,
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
            Praiastyle.decorativeCircle2,
            {
              bottom: height * 0.15,
              right: width * 0.1,
              width: width * 0.4,
              height: width * 0.4,
            },
          ]}
        />

        <View style={Praiastyle.header}>
          <TouchableOpacity style={Praiastyle.backButton} onPress={handleBack}>
            <Ionicons name="chevron-back" size={28} color="#fff" />
          </TouchableOpacity>

          <View style={Praiastyle.headerTitleContainer}>
            <Text style={Praiastyle.headerSubtitle}>NOW PLAYING</Text>
            <Text style={Praiastyle.headerTitle}>Amor Na Praia</Text>
          </View>

          <TouchableOpacity
            style={Praiastyle.menuButton}
            onPress={() => toggleFavorite(songData)} 
          >
            <AntDesign
              name="heart"
              size={28}
              color={isFavorite(songData.id) ? "#ff0084ff" : "#fff"} 
            />
          </TouchableOpacity>
        </View>

      <Animated.View style={[Praiastyle.content, { opacity: fadeAnim }]}>
                <View style={Praiastyle.mainContent}>
                  {/* ส่วนบน: อัลบั้ม */}
                  <View style={Praiastyle.albumContainer}>
                    <View style={Praiastyle.albumShadow}>
                      <Animated.Image
                        source={require("../assets/photomusic/Amor_Na_Praia.png")}
                        style={[
                          Praiastyle.albumArt,
                          {
                            transform: [{ rotate: rotateInterpolate }],
                          },
                        ]}
                        resizeMode="cover"
                      />
                    </View>
                    <View style={Praiastyle.vinylCenter}>
                      <View style={Praiastyle.vinylDot} />
                    </View>
                  </View>
       
                   {/* ส่วนกลาง: ข้อมูลเพลงและเนื้อเพลง (รวมอยู่ในตำแหน่งเดียวกัน) */}
                   <View style={Praiastyle.songInfoSection}>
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
                       <Text style={Praiastyle.songTitle}>Amor Na Praia</Text>
                       <Text
                         style={[
                           Praiastyle.artist,
                           { fontSize: 19, fontWeight: "800" },
                         ]}
                       >
                         (SUPER SLOWED)
                       </Text>
                       <Text style={Praiastyle.artist}>Flame Runner</Text>
                     </Animated.View>
       
                     {/* เมื่อเล่น: แสดงเนื้อเพลงแทนที่ชื่อเพลง */}
                     <Animated.View
                       style={[
                         Praiastyle.lyricOverlay,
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
                       <Text style={Praiastyle.currentLyric}>{currentLyric}</Text>
                     </Animated.View>
                   </View>
       
                   {/* ส่วนล่าง: สไลเดอร์และปุ่มควบคุม */}
                   <View style={Praiastyle.controlsSection}>
                     {/* สไลเดอร์ */}
                     <View style={Praiastyle.progressContainer}>
                       <Slider
                         style={Praiastyle.slider}
                         minimumValue={0}
                         maximumValue={duration}
                         value={position}
                         minimumTrackTintColor="#44008b"
                         maximumTrackTintColor="rgba(255,228,242,0.2)"
                         thumbTintColor="#ffe4f2"
                         thumbStyle={Praiastyle.thumbStyle}
                         onSlidingComplete={async (value) => {
                           if (soundRef.current) {
                             await soundRef.current.setPositionAsync(value);
                             const lyric = findCurrentLyric(value);
                             setCurrentLyric(lyric);
                           }
                         }}
                       />
       
                       <View style={Praiastyle.timeContainer}>
                         <Text style={Praiastyle.timeText}>
                           {formatTime(position)}
                         </Text>
                         <Text style={Praiastyle.timeText}>
                           {formatTime(duration)}
                         </Text>
                       </View>
                     </View>
       
                     {/* ปุ่มควบคุม */}
                     <View style={Praiastyle.controlsContainer}>
                       <TouchableOpacity
                         style={Praiastyle.controlButton}
                         onPress={handleShuffle}
                       >
                         <Ionicons
                           name="shuffle"
                           size={26}
                           color="rgba(255,255,255,0.7)"
                         />
                       </TouchableOpacity>
       
                       <TouchableOpacity
                         style={Praiastyle.controlButton}
                         onPress={() => navigation.navigate("Avangard")}
                       >
                         <Ionicons name="play-skip-back" size={28} color="#fff" />
                       </TouchableOpacity>
       
                       <TouchableOpacity
                         style={[
                           Praiastyle.playButton,
                           isLoading && Praiastyle.disabledButton,
                         ]}
                         onPress={togglePlayStop}
                         disabled={isLoading}
                       >
                         <Animated.View
                           style={[
                             Praiastyle.playButtonInner,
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
                         style={Praiastyle.controlButton}
                         onPress={() => navigation.navigate("Kamin")}
                       >
                         <Ionicons name="play-skip-forward" size={28} color="#fff" />
                       </TouchableOpacity>
       
                       <TouchableOpacity
                         style={Praiastyle.controlButton}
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
                     <View style={Praiastyle.additionalControls}>
                       <TouchableOpacity
                         style={Praiastyle.restartButton}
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
                         <Text style={Praiastyle.restartButtonText}>Restart</Text>
                       </TouchableOpacity>
                     </View>
                   </View>
                 </View>
               </Animated.View>

        <View style={Praiastyle.nowPlayingBar}>
          <View style={Praiastyle.nowPlayingIndicator}>
            <View
              style={[
                Praiastyle.playingDot,
                isPlaying && Praiastyle.playingDotActive,
              ]}
            />
            <Text style={Praiastyle.nowPlayingText}>
              {isLoading ? "Loading..." : isPlaying ? "Now Playing" : "Paused"}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
