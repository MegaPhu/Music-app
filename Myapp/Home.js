import React, { useState, useCallback, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  TextInput,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { homestyle } from "../Mystyle/homestyle";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { Audio } from "expo-av";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";

export default function Home() {
  const navigation = useNavigation();
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  const [sound, setSound] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState(null);
  const [searchText, setSearchText] = useState("");

  // หยุดเล่นเมื่อออกจากหน้า - ย้ายมาไว้ก่อนเงื่อนไข fontsLoaded
  useFocusEffect(
    useCallback(() => {
      return () => {
        (async () => {
          if (sound) {
            await sound.unloadAsync();
          }
        })();
      };
    }, [sound])
  );

  if (!fontsLoaded) {
    return (
      <View style={homestyle.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // Trending images
  const trendingImages = [
    {
      id: "1",
      source: require("../assets/photomusic/SLAVA_FUNK.png"),
      title: "SLAVA FUNK",
      screen: "Slavafunk",
      artist: "yngastrobeatz. • MVSTERIOUS • Hxmr",
    },
    {
      id: "2",
      source: require("../assets/photomusic/NO_ERA_AMOR.png"),
      title: "NO ERA AMOR",
      screen: "Noeraamor",
      artist: "DJ Asul",
    },
    {
      id: "3",
      source: require("../assets/photomusic/PASSO_BEM_SOLTO.png"),
      title: "PASSO BEM SOLTO",
      screen: "Passo",
      artist: "ATLXS",
    },
    {
      id: "4",
      source: require("../assets/photomusic/NEXT.png"),
      title: "NEXT!",
      screen: "Next",
      artist: "NCTS",
    },
    {
      id: "5",
      source: require("../assets/photomusic/MATUSHKA ULTRAFUNK.png"),
      title: "MATUSHKA ULTRAFUNK",
      screen: "Matushka",
      artist: "satirin, EVO, FUNK DEMON",
    },
  ];

  // Recommendation images
  const recommendationImages = [
    {
      id: "6",
      source: require("../assets/photomusic/INFERNAL.png"),
      title: "FUNK INFERNAL",
      screen: "Infernal",
      artist: "Mxng0, DYGO",
    },
    {
      id: "7",
      source: require("../assets/photomusic/CANTO_DE_LUNA.png"),
      title: "CANTO DE LUNA",
      screen: "Canto",
      artist: "ICEDMANE, h6itam, DYSMANE",
    },
    {
      id: "8",
      source: require("../assets/photomusic/MONTAGEM_XONADA.png"),
      title: "MONTAGEM XONADA",
      screen: "Xonada",
      artist: "Dj Samir, MXZI, DJ Javi26",
    },
    {
      id: "9",
      source: require("../assets/photomusic/MONTAGEM_BAILÃO.png"),
      title: "MONTAGEM BAILÃO",
      screen: "Bailao",
      artist: "Repsaj, ATLXS, MC Jhey",
    },
    {
      id: "10",
      source: require("../assets/photomusic/LOS_VOLTAJE.png"),
      title: "LOS VOLTAJE",
      screen: "Voltaje",
      artist: "Sayfalse · Yb Wasg'ood · Ariis",
    },
  ];

  // NewReleases images
  const newReleasesImages = [
    {
      id: "11",
      source: require("../assets/photomusic/LUNA_BALA.png"),
      title: "LUNA BALA",
      screen: "Luna",
      artist: "Yb Wasg'ood · Ariis",
      audioFile: require("../assets/mp3/LUNA BALA (Slowed) - TrapMusicHDTV.mp3"),
    },
    {
      id: "12",
      source: require("../assets/photomusic/MONTAGEM_TOMADA.png"),
      title: "MONTAGEM TOMADA",
      screen: "Tomada",
      artist: "MXZI",
      audioFile: require("../assets/mp3/MONTAGEM TOMADA SLOWED - The Vibe Guide.mp3"),
    },
    {
      id: "13",
      source: require("../assets/photomusic/FUNK_DE_BELEZE.png"),
      title: "FUNK DE BELEZA",
      screen: "Beleza",
      artist: "Nateki, MC MAYAH, Scythermane",
      audioFile: require("../assets/mp3/Funk de Beleza (Slowed) - Nateki.mp3"),
    },
    {
      id: "14",
      source: require("../assets/photomusic/AVANGARD.png"),
      title: "AVANGARD",
      screen: "Avangard",
      artist: "LONOWN",
      audioFile: require("../assets/mp3/LONOWN - AVANGARD (SLOWED) [Official Visualizer] - Armada Music TV.mp3"),
    },
    {
      id: "15",
      source: require("../assets/photomusic/Amor_Na_Praia.png"),
      title: "Amor Na Praia",
      screen: "Praia",
      artist: "Flame Runner",
      audioFile: require("../assets/mp3/Amor Na Praia (Super Slowed) - Flame Runner.mp3"),
    },
    {
      id: "16",
      source: require("../assets/photomusic/Kamin.png"),
      title: "Kamin",
      screen: "Kamin",
      artist: "EMIN feat. JONY",
      audioFile: require("../assets/mp3/EMIN feat. JONY - КАМИН - EminOfficial.mp3"),
    },
    {
      id: "17",
      source: require("../assets/photomusic/Blue.png"),
      title: "Blue",
      screen: "Blue",
      artist: "yung kai",
      audioFile: require("../assets/mp3/Yung Kai - Blue.mp3"),
    },
    {
      id: "18",
      source: require("../assets/photomusic/Die With A Smile.png"),
      title: "Die With A Smile",
      screen: "Smile",
      artist: "Lady Gaga, Bruno Mars",
      audioFile: require("../assets/mp3/Die With A Smile (slowed & reverb) .mp3"),
    },
    {
      id: "19",
      source: require("../assets/photomusic/Impossible.png"),
      title: "Impossible",
      screen: "Impossible",
      artist: "James Arthur",
      audioFile: require("../assets/mp3/James Arthur - Impossible (Lyrics) - Taj Tracks.mp3"),
    },
    {
      id: "20",
      source: require("../assets/photomusic/Sweater Weather.png"),
      title: "Sweater Weather",
      screen: "Sweater",
      artist: "The Neighbourhood",
      audioFile: require("../assets/mp3/Nightcore - Sweater Weather (Female Version) - Zen - Kun.mp3"),
    },
    {
      id: "21",
      source: require("../assets/photomusic/ALNACER! (Ultra Slowed).png"),
      title: "AL NACER!",
      screen: "Alnacer",
      artist: "· Sayfalse · Nulteex",
      audioFile: require("../assets/mp3/AL NACER! (Ultra Slowed) - Sayfalse.mp3"),
    },
    {
      id: "22",
      source: require("../assets/photomusic/Shameless.png"),
      title: "Shameless",
      screen: "Shameless",
      artist: "Camila Cabello",
      audioFile: require("../assets/mp3/camila cabello - shameless  sped up tiktok remix - AD神 Music.mp3"),
    },
    {
      id: "23",
      source: require("../assets/photomusic/Est-ce que tu maimes.png"),
      title: "Est-ce que tu m'aimes ?",
      screen: "Maimes",
      artist: "· GIMS",
      audioFile: require("../assets/mp3/Est-ce que tu m'aimes  (Slowed) - GIMS.mp3"),
    },
    {
      id: "24",
      source: require("../assets/photomusic/LET THE WORLD BURN.png"),
      title: "LET THE WORLD BURN",
      screen: "Burn",
      artist: "Chris Grey",
      audioFile: require("../assets/mp3/Chris Grey - LET THE WORLD BURN (Official Lyric Video) - Chris Grey.mp3"),
    },
    {
      id: "25",
      source: require("../assets/photomusic/kings & queens.png"),
      title: "KINGS & QUEENS",
      screen: "King",
      artist: "Ava Max",
      audioFile: require("../assets/mp3/Ava Max kings and queens slowed reverb Tik Tok - Savage Remix.mp3"),
    },
  ];

  // รวมเพลงทั้งหมดสำหรับค้นหา
  const allSongs = [
    ...trendingImages.map((item) => ({ ...item, section: "Trending" })),
    ...recommendationImages.map((item) => ({
      ...item,
      section: "Recommendation",
    })),
    ...newReleasesImages.map((item) => ({ ...item, section: "New Releases" })),
  ];

  // ฟิลเตอร์เพลงตาม searchText
  const filteredSongs = allSongs.filter((item) =>
    (item.title + (item.artist || ""))
      .toLowerCase()
      .includes(searchText.toLowerCase())
  );

  // Render สำหรับผลลัพธ์ค้นหา
  const renderSearchItem = ({ item }) => (
    <TouchableOpacity
      style={{
        flexDirection: "row",
        alignItems: "center",
        padding: 10,
        borderBottomWidth: 0.5,
        borderBottomColor: "#ffffff33",
      }}
      onPress={() => {
        if (item.screen) {
          navigation.navigate(item.screen, { id: item.id });
        }
      }}
    >
      <Image
        source={item.source}
        style={{ width: 50, height: 50, borderRadius: 8, marginRight: 10 }}
      />
      <View style={{ flex: 1 }}>
        <Text style={{ color: "#fff", fontSize: 14 }} numberOfLines={1}>
          {item.title}
        </Text>
        {item.artist && (
          <Text style={{ color: "#aaa", fontSize: 12 }} numberOfLines={1}>
            {item.artist}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  // Render functions เดิม (Trending / Recommendation / New Releases)
  const renderTrendingItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        if (item.id === "1") navigation.navigate("Slavafunk", { id: item.id });
        else if (item.id === "2")
          navigation.navigate("Noeraamor", { id: item.id });
        else if (item.id === "3") navigation.navigate("Passo", { id: item.id });
        else if (item.id === "4") navigation.navigate("Next", { id: item.id });
        else if (item.id === "5")
          navigation.navigate("Matushka", { id: item.id });
      }}
      style={homestyle.trendingItem}
    >
      <Image source={item.source} style={homestyle.trendingImage} />
      <View style={homestyle.trendingTextContainer}>
        <Text style={homestyle.trendingTitle} numberOfLines={1}>
          {item.title}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderRecommendationItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        if (item.id === "6") navigation.navigate("Infernal", { id: item.id });
        else if (item.id === "7") navigation.navigate("Canto", { id: item.id });
        else if (item.id === "8")
          navigation.navigate("Xonada", { id: item.id });
        else if (item.id === "9")
          navigation.navigate("Bailao", { id: item.id });
        else if (item.id === "10")
          navigation.navigate("Voltaje", { id: item.id });
      }}
      style={homestyle.recommendationItem}
    >
      <Image source={item.source} style={homestyle.recommendationImage} />
      <Text style={homestyle.recommendationTitle} numberOfLines={1}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );

  const renderNewReleasesItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => {
        if (item.id === "11") 
          navigation.navigate("Luna", { id: item.id });
        else if (item.id === "12")
          navigation.navigate("Tomada", { id: item.id });
        else if (item.id === "13")
          navigation.navigate("Beleza", { id: item.id });
        else if (item.id === "14")
          navigation.navigate("Avangard", { id: item.id });
        else if (item.id === "15")
          navigation.navigate("Praia", { id: item.id });
        else if (item.id === "16")
          navigation.navigate("Kamin", { id: item.id });
        else if (item.id === "17") 
          navigation.navigate("Blue", { id: item.id });
        else if (item.id === "18")
          navigation.navigate("Smile", { id: item.id });
        else if (item.id === "19")
          navigation.navigate("Impossible", { id: item.id });
        else if (item.id === "20")
          navigation.navigate("Sweater", { id: item.id });
        else if (item.id === "21")
          navigation.navigate("Alnacer", { id: item.id });
        else if (item.id === "22")
          navigation.navigate("Shameless", { id: item.id });
        else if (item.id === "23")
          navigation.navigate("Maimes", { id: item.id });
        else if (item.id === "24")
          navigation.navigate("Burn", { id: item.id });
        else if (item.id === "25")
          navigation.navigate("King", { id: item.id });
      }}
      style={homestyle.newReleasesItem}
    >
      <Image source={item.source} style={homestyle.newReleasesImage} />
      <View style={homestyle.newReleasesTextContainer}>
        <Text style={homestyle.newReleasesTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={homestyle.newReleasesArtist} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>
      <TouchableOpacity
        style={homestyle.playButton}
        onPress={() => handlePlay(item)}
      >
        <Ionicons
          name={currentTrackId === item.id && isPlaying ? "pause" : "play"}
          size={23}
          color="#fff"
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const dataToShow = searchText.length > 0 ? filteredSongs : [];

  async function handlePlay(item) {
    try {
      // ถ้ากดซ้ำให้สลับสถานะเล่น/หยุด
      if (currentTrackId === item.id && sound) {
        const status = await sound.getStatusAsync();
        if (status.isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
        return;
      }

      // ถ้ามีเพลงที่เล่นอยู่ก่อนหน้าให้หยุด
      if (sound) {
        await sound.unloadAsync();
        setSound(null);
        setIsPlaying(false);
      }

      // โหลดเพลงใหม่
      if (!item.audioFile) {
        console.warn("No audio file found for:", item.title);
        return;
      }

      const { sound: newSound } = await Audio.Sound.createAsync(
        item.audioFile,
        { shouldPlay: true }
      );

      setSound(newSound);
      setIsPlaying(true);
      setCurrentTrackId(item.id);

      newSound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) {
          setIsPlaying(false);
          setCurrentTrackId(null);
          setSound(null);
        }
      });
    } catch (error) {
      console.error("Error playing sound:", error);
    }
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <LinearGradient
        colors={["#00000f", "#2a004b", "#ffb6c1"]}
        style={homestyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <FlatList
          data={dataToShow}
          keyExtractor={(item, index) => item.id + "_" + index}
          renderItem={searchText.length > 0 ? renderSearchItem : null}
          ListHeaderComponent={
            <>
              {/* Header */}
              <View style={homestyle.header}>
                <View style={homestyle.profileContainer}>
                  <Image
                    source={require("../assets/photomusic/Profile.png")}
                    style={homestyle.profileImage}
                  />
                  <View style={homestyle.welcomeContainer}>
                    <Text style={homestyle.welcomeText}>Good morning</Text>
                    <Text style={homestyle.username}>PhuPhui</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={homestyle.notificationButton}
                  onPress={() => navigation.navigate("Love")}
                >
                  <AntDesign name="heart" size={28} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Search Box */}
              <View style={homestyle.searchContainer}>
                <View style={homestyle.searchBox}>
                  <Ionicons
                    name="search"
                    size={20}
                    color="#ffffffff"
                    style={homestyle.searchIcon}
                  />
                  <TextInput
                    style={homestyle.searchInput}
                    placeholder="Search for songs"
                    placeholderTextColor="#ffffff8a"
                    value={searchText}
                    onChangeText={(text) => setSearchText(text)}
                  />
                </View>
              </View>

              {/* Sections (เฉพาะตอนยังไม่ search) */}
              {searchText.length === 0 && (
                <>
                  {/* Trending */}
                  <View style={homestyle.section}>
                    <View style={homestyle.sectionHeader}>
                      <Text style={homestyle.sectionTitle}>Trending Now</Text>
                      <TouchableOpacity>
                        <Text style={homestyle.seeAllText}>See all</Text>
                      </TouchableOpacity>
                    </View>
                    <FlatList
                      data={trendingImages}
                      renderItem={renderTrendingItem}
                      keyExtractor={(item, index) =>
                        `trending_${item.id}_${index}`
                      }
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={homestyle.trendingList}
                    />
                  </View>

                  {/* Recommendation */}
                  <View style={homestyle.section}>
                    <View style={homestyle.sectionHeader}>
                      <Text style={homestyle.sectionTitle}>Made For You</Text>
                      <TouchableOpacity>
                        <Text style={homestyle.seeAllText}>See all</Text>
                      </TouchableOpacity>
                    </View>
                    <FlatList
                      data={recommendationImages}
                      renderItem={renderRecommendationItem}
                      keyExtractor={(item, index) =>
                        `recommend_${item.id}_${index}`
                      }
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={homestyle.recommendationList}
                    />
                  </View>

                  {/* New Releases */}
                  <View style={homestyle.section}>
                    <View style={homestyle.sectionHeader}>
                      <Text style={homestyle.sectionTitle}>New Releases</Text>
                      <TouchableOpacity>
                        <Text style={homestyle.seeAllText}>See all</Text>
                      </TouchableOpacity>
                    </View>
                    <FlatList
                      data={newReleasesImages}
                      renderItem={renderNewReleasesItem}
                      keyExtractor={(item, index) => `new_${item.id}_${index}`}
                      scrollEnabled={false}
                      contentContainerStyle={homestyle.newReleasesList}
                    />
                  </View>
                </>
              )}
            </>
          }
          ListFooterComponent={<View style={homestyle.bottomSpacing} />}
        />
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
