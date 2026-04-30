import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const homestyle = StyleSheet.create({
  // Container หลัก
  container: {
    flex: 1,
    backgroundColor: "#0f0c29",
    paddingTop: 60,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 25,
  },

  profileContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },

  welcomeContainer: {
    marginLeft: 12,
  },

  welcomeText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
  },

  username: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: "#ffffff",
    marginTop: 2,
  },

  notificationButton: {
    padding: 12,
    borderRadius: 25,
    backgroundColor: 'rgba(68,0,139,0.2)',
    shadowColor: "#44008b",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },

  // Search
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },

  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 18,
    backgroundColor: "rgba(255,255,255,0.1)",
    height: 50,
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },

  searchInput: {
    flex: 1,
    height: "100%",
    fontSize: 16,
    color: "#fff",
    fontFamily: "Poppins_400Regular",
  },

  searchIcon: {
    marginRight: 12,
  },

  // Sections
  section: {
    marginBottom: 30,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 15,
  },

  sectionTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontFamily: "Poppins_700Bold",
  },

  seeAllText: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    fontFamily: "Poppins_500Medium",
  },

  // Trending
  trendingList: {
    paddingLeft: 20,
    paddingRight: 10,
  },

  trendingItem: {
    width: 160,
    marginRight: 15,
    borderRadius: 12,
    overflow: "hidden",
  },

  trendingImage: {
    width: "100%",
    height: 160,
    borderRadius: 12,
  },

  trendingTextContainer: {
    justifyContent: "center", // จัดแนวตั้งกลาง
    alignItems: "center", // จัดแนวนอนกลาง
    marginTop: 8,
  },

  trendingTitle: {
    fontSize: 14,
    color: "#ffffff",
    fontFamily: "Poppins_500Medium",
    textAlign: "center",
  },

  // Recommendation
  recommendationList: {
    paddingLeft: 20,
    paddingRight: 10,
  },

  recommendationItem: {
    width: 120,
    marginRight: 15,
    alignItems: "center",
  },

  recommendationImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },

  recommendationTitle: {
    fontSize: 12,
    color: "#ffffff",
    fontFamily: "Poppins_400Regular",
    marginTop: 8,
    textAlign: "center",
  },

  // New Releases
  newReleasesList: {
    paddingHorizontal: 20,
  },

  newReleasesItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 12,
    padding: 10,
  },

  newReleasesImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },

  newReleasesTextContainer: {
    flex: 1,
    marginLeft: 15,
  },

  newReleasesTitle: {
    fontSize: 16,
    color: "#ffffff",
    fontFamily: "Poppins_500Medium",
    marginBottom: 4,
  },

  newReleasesArtist: {
    fontSize: 14,
    color: "rgba(255,255,255,0.7)",
    fontFamily: "Poppins_400Regular",
  },

  playButton: {
    width: 40,
    height: 40,
    right: 10,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  bottomSpacing: {
    height: 30,
  },
});
