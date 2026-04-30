import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Linking,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import { FontAwesome5, FontAwesome6, Entypo } from "@expo/vector-icons";
import { loginstyle } from "../Mystyle/loginstyle";

const iconSize = 36;

const openLink = (url) => {
  Linking.openURL(url).catch((err) =>
    console.error("Failed to open URL:", err)
  );
};

const SocialIcons = () => {
  const iconWrapper = {
    width: iconSize + 12,
    height: iconSize + 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.32)",
    borderRadius: 12,
    marginHorizontal: 8,
  };

  return (
    <View
      style={{
        flexDirection: "row",
        marginTop: 20,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Twitter */}
      <TouchableOpacity onPress={() => openLink("https://x.com/")}>
        <View style={iconWrapper}>
          <FontAwesome6
            name="square-x-twitter"
            size={iconSize}
            color="#000000ff"
          />
        </View>
      </TouchableOpacity>

      {/* Facebook */}
      <TouchableOpacity onPress={() => openLink("https://www.facebook.com/")}>
        <View style={iconWrapper}>
          <FontAwesome5
            name="facebook-square"
            size={iconSize}
            color="#1166d5ff"
          />
        </View>
      </TouchableOpacity>

      {/* Instagram */}
      <TouchableOpacity onPress={() => openLink("https://www.instagram.com/")}>
        <View style={iconWrapper}>
          <View
            style={{
              width: iconSize,
              height: iconSize,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <MaskedView
              maskElement={
                <View
                  style={{
                    width: iconSize,
                    height: iconSize,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Entypo name="instagram" size={iconSize} color="white" />
                </View>
              }
              style={{ width: iconSize, height: iconSize }}
            >
              <LinearGradient
                colors={["#405DE6", "#5B51D8", "#C13584", "#F77737"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ width: iconSize, height: iconSize }}
              />
            </MaskedView>
          </View>
        </View>
      </TouchableOpacity>

      {/* Google */}
      <TouchableOpacity
        onPress={() => openLink("https://accounts.google.com/")}
      >
        <View style={iconWrapper}>
          <View
            style={{
              width: iconSize,
              height: iconSize,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <MaskedView
              maskElement={
                <View
                  style={{
                    width: iconSize,
                    height: iconSize,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <FontAwesome5 name="google" size={iconSize} color="white" />
                </View>
              }
              style={{ width: iconSize, height: iconSize }}
            >
              <LinearGradient
                colors={["#4285F4", "#EA4335", "#FBBC05", "#34A853"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{ width: iconSize, height: iconSize }}
              />
            </MaskedView>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default function Login({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  //ชื่อแล้วรหัสlogin
  const handleLogin = () => {
    const correctUsername = "";
    const correctPassword = "";

    if (username === correctUsername && password === correctPassword) {
      navigation.replace("Home");
    } else {
      Alert.alert("Error", "Invalid username or password");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#00000f", "#2a004b", "#ffb6c1"]}
        style={loginstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        {/* Header Section */}
        <View style={loginstyle.header}>
          <Text style={loginstyle.login}>Welcome Back</Text>
          <Text style={loginstyle.subtitle}>Login to your account</Text>
        </View>

        {/* Form Section */}
        <View style={loginstyle.formContainer}>
          <TextInput
            style={loginstyle.input}
            placeholder="Username or Email"
            placeholderTextColor="#ffffff8a"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
          />
          <TextInput
            style={loginstyle.input}
            placeholder="Password"
            placeholderTextColor="#ffffff8a"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={loginstyle.forgotPassword}>
            <Text style={loginstyle.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={loginstyle.loginButton}
            onPress={handleLogin}
          >
            <LinearGradient
              colors={["#1a1a40", "#4e54c8", "#2c3e50"]}
              style={loginstyle.gradientButton}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={loginstyle.loginButtonText}>Login</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={loginstyle.divider}>
            <View style={loginstyle.dividerLine} />
            <Text style={loginstyle.dividerText}>or continue with</Text>
            <View style={loginstyle.dividerLine} />
          </View>

          <View style={loginstyle.socialContainer}>
            <SocialIcons />
          </View>
        </View>

        {/* Footer */}
        <View style={loginstyle.footer}>
          <View style={loginstyle.signupContainer}>
            <Text style={loginstyle.signupText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate("Signup")}>
              <Text style={loginstyle.signupLink}>Sign up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}
