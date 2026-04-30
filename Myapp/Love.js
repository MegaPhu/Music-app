import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  StatusBar,
  Platform,
  KeyboardAvoidingView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useFavorite } from "../contexts/FavoriteContext";
import { LoveStyle } from "../Mystyle/lovestyle";
import { Audio } from "expo-av";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

export default function Love() {
  const { favoriteSongs } = useFavorite();
  const soundRef = useRef(null);
  const [currentPlaying, setCurrentPlaying] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [songDurations, setSongDurations] = useState({});

  const navigation = useNavigation();

  useEffect(() => {
    const loadDurations = async () => {
      const durations = {};
      for (const song of favoriteSongs) {
        try {
          const { sound } = await Audio.Sound.createAsync(song.audioFile, {
            shouldPlay: false,
          });
          const status = await sound.getStatusAsync();
          durations[song.id] = status.durationMillis || 0;
          await sound.unloadAsync();
        } catch (error) {
          durations[song.id] = 0;
        }
      }
      setSongDurations(durations);
    };

    if (favoriteSongs.length > 0) {
      loadDurations();
    }
  }, [favoriteSongs]);

  const playSong = async (song) => {
    try {
      if (soundRef.current) {
        const status = await soundRef.current.getStatusAsync();
        if (status.isLoaded) await soundRef.current.unloadAsync();
        soundRef.current = null;
      }

      const { sound } = await Audio.Sound.createAsync(song.audioFile, {
        shouldPlay: true,
      });
      soundRef.current = sound;
      setCurrentPlaying(song.id);
      setIsPlaying(true);

      sound.setOnPlaybackStatusUpdate((status) => {
        if (!status.isLoaded) return;
        if (status.didJustFinish) {
          setCurrentPlaying(null);
          setIsPlaying(false);
        }
      });
    } catch (error) {
      console.log("Error playing song:", error);
    }
  };

  const playAllSongs = async () => {
    if (favoriteSongs.length > 0) {
      playSong(favoriteSongs[0]);
    }
  };

  const playRandomSong = () => {
    if (favoriteSongs.length === 0) return;
    const randomIndex = Math.floor(Math.random() * favoriteSongs.length);
    playSong(favoriteSongs[randomIndex]);
  };

  const formatDuration = (millis) => {
    if (!millis) return "0:00";
    const minutes = Math.floor(millis / 60000);
    const seconds = Math.floor((millis % 60000) / 1000);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const handlePressSong = (song) => {
    try {
      navigation.navigate(song.screen, { song });
    } catch (error) {
      console.log("Navigation error:", error);
      navigation.navigate("Home");
    }
  };

  const renderRecentItem = ({ item }) => (
    <TouchableOpacity
      style={LoveStyle.recentItem}
      onPress={() => handlePressSong(item)}
    >
      <View style={LoveStyle.albumContainer}>
        <Image source={item.source} style={LoveStyle.recentAlbumArt} />
        <View style={LoveStyle.playButtonSmall}>
          <Ionicons name="play" size={14} color="#000" />
        </View>
      </View>
      <View style={LoveStyle.recentTextContainer}>
        <Text style={LoveStyle.recentTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={LoveStyle.recentArtist} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderSongItem = ({ item }) => (
    <TouchableOpacity
      style={[
        LoveStyle.songItem,
        currentPlaying === item.id && LoveStyle.songItemPlaying,
      ]}
      onPress={() => handlePressSong(item)}
    >
      <View style={LoveStyle.albumContainer}>
        <Image source={item.source} style={LoveStyle.albumArt} />
        {currentPlaying === item.id && (
          <View style={LoveStyle.playingIndicator}>
            <Ionicons name="pause" size={16} color="#000" />
          </View>
        )}
      </View>

      <View style={LoveStyle.songInfo}>
        <Text style={LoveStyle.songTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={LoveStyle.songArtist} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>

      <Text style={LoveStyle.songDuration}>
        {formatDuration(songDurations[item.id])}
      </Text>

      <TouchableOpacity style={LoveStyle.moreButton}>
        <Ionicons name="ellipsis-horizontal" size={20} color="#b3b3b3" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        if (soundRef.current) {
          soundRef.current.stopAsync().catch(() => {});
          soundRef.current.unloadAsync().catch(() => {});
          soundRef.current = null;
          setCurrentPlaying(null);
          setIsPlaying(false);
        }
      };
    }, [])
  );

  if (favoriteSongs.length === 0) {
    return (
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <LinearGradient
          colors={["#00000f", "#1a0035", "#2a004b"]}
          style={LoveStyle.container}
        >
          <StatusBar
            barStyle="light-content"
            translucent
            backgroundColor="transparent"
          />
          <View style={LoveStyle.emptyContainer}>
            <View style={LoveStyle.emptyIconContainer}>
              <Ionicons name="heart" size={80} color="#ffb6c1" />
            </View>
            <Text style={LoveStyle.emptyTitle}>
              Your liked songs will appear here
            </Text>
            <Text style={LoveStyle.emptyText}>
              Start building your collection by tapping the heart icon on any
              song
            </Text>
          </View>
        </LinearGradient>
      </KeyboardAvoidingView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#00000f", "#2a004b", "#ffb6c1"]}
        style={LoveStyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        <FlatList
          data={[{ key: "main-content" }]}
          renderItem={() => (
            <View style={LoveStyle.scrollContainer}>
              {/* Header Section */}
              <View style={LoveStyle.header}>
                <View style={LoveStyle.headerContent}>
                  <Image
                    source={require("../assets/photomusic/Profile.png")}
                    style={LoveStyle.profileImage}
                  />
                  <View style={LoveStyle.headerText}>
                    <Text style={LoveStyle.headerSubtitle}>PLAYLIST</Text>
                    <Text style={LoveStyle.headerTitle}>Liked Songs</Text>
                    <Text style={LoveStyle.headerSubtitle}>
                      {favoriteSongs.length} songs • Updated today
                    </Text>
                  </View>
                </View>

                <View style={LoveStyle.statsContainer}>
                  <View style={LoveStyle.statItem}>
                    <Text style={LoveStyle.statNumber}>
                      {favoriteSongs.length}
                    </Text>
                    <Text style={LoveStyle.statLabel}>Songs</Text>
                  </View>
                  <View style={LoveStyle.statItem}>
                    <Text style={LoveStyle.statNumber}>
                      {Math.floor(favoriteSongs.length * 2.3)}
                    </Text>
                    <Text style={LoveStyle.statLabel}>Minutes</Text>
                  </View>
                  <View style={LoveStyle.statItem}>
                    <Text style={LoveStyle.statNumber}>
                      {new Set(favoriteSongs.map((song) => song.artist)).size}
                    </Text>
                    <Text style={LoveStyle.statLabel}>Artists</Text>
                  </View>
                </View>

                <View style={LoveStyle.actionButtons}>
                  <TouchableOpacity
                    style={LoveStyle.playAllButton}
                    onPress={playAllSongs}
                  >
                    <Ionicons name="play" size={20} color="#000" />
                    <Text style={LoveStyle.playAllText}>PLAY ALL</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={LoveStyle.shuffleButton}
                    onPress={playRandomSong}
                  >
                    <Ionicons name="shuffle" size={18} color="#fff" />
                    <Text style={LoveStyle.shuffleText}>SHUFFLE</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Recently Played Section */}
              {favoriteSongs.length > 0 && (
                <View style={LoveStyle.section}>
                  <View style={LoveStyle.sectionHeader}>
                    <Text style={LoveStyle.sectionTitle}>Recently played</Text>
                  </View>
                  <FlatList
                    horizontal
                    data={favoriteSongs.slice(0, 10)}
                    renderItem={renderRecentItem}
                    keyExtractor={(item) => `recent-${item.id}`}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={LoveStyle.recentListContent}
                  />
                </View>
              )}

              {/* All Songs Section */}
              <View style={LoveStyle.section}>
                <View style={LoveStyle.sectionHeader}>
                  <Text style={LoveStyle.sectionTitle}>All liked songs</Text>
                  <Text style={LoveStyle.songCount}>
                    {favoriteSongs.length} songs
                  </Text>
                </View>
                <FlatList
                  data={favoriteSongs}
                  renderItem={renderSongItem}
                  keyExtractor={(item) => `song-${item.id}`}
                  scrollEnabled={false}
                  style={LoveStyle.songsList}
                />
              </View>
            </View>
          )}
          keyExtractor={(item) => item.key}
          showsVerticalScrollIndicator={false}
        />
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
