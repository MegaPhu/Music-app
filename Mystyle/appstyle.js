import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get('window');

export const appstyle = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: height * 0.05,
    paddingHorizontal: 20,
    backgroundColor: '#000054', 
  },

  headerSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: height * 0.1,
  },

  logoContainer: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },

  logo: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 4,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },

  appTitle: {
    fontFamily: "Poppins_700Bold",
    fontSize: 36,
    color: "white",
    textAlign: "center",
    marginTop: 30,
    marginBottom: 10,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },

  appSubtitle: {
    fontFamily: "Poppins_400Regular",
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.8)",
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
  },

  buttonSection: {
    width: "100%",
    alignItems: "center",
    marginBottom: height * 0.05,
  },

  primaryButton: {
    backgroundColor: "#ed415eff",
    width: "100%",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ed415eff",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
    marginBottom: 15,
  },

  primaryButtonText: {
    fontFamily: "Poppins_700Bold",
    fontSize: 18,
    color: "white",
  },

  secondaryButton: {
    paddingVertical: 12,
  },

  secondaryButtonText: {
    fontFamily: "Pppins_400Regular",
    fontSize: 16,
    color: "rgba(255, 255, 255, 0.7)",
  },
});