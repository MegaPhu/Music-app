import React, { useState } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { signinstyle } from "../Mystyle/signupstyle";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  return (
    <LinearGradient
      colors={["#00000f", "#2a004b", "#ffb6c1"]}
      style={signinstyle.container}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={signinstyle.keyboardAvoid}
      >
        <ScrollView 
          contentContainerStyle={signinstyle.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={signinstyle.header}>
            <Text style={signinstyle.title}>Create Account</Text>
            <Text style={signinstyle.subtitle}>Join our community today</Text>
          </View>

          <View style={signinstyle.formContainer}>
            <View style={signinstyle.inputContainer}>
              <TextInput
                style={signinstyle.input}
                placeholder="Email Address"
                placeholderTextColor="#A0A0A0"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={signinstyle.inputContainer}>
              <TextInput
                style={signinstyle.input}
                placeholder="Password"
                placeholderTextColor="#A0A0A0"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <View style={signinstyle.inputContainer}>
              <TextInput
                style={signinstyle.input}
                placeholder="Confirm Password"
                placeholderTextColor="#A0A0A0"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>

            <TouchableOpacity style={signinstyle.button}>
              <LinearGradient
                colors={["#667eea", "#764ba2"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={signinstyle.gradientButton}
              >
                <Text style={signinstyle.buttonText}>Create Account</Text>
              </LinearGradient>
            </TouchableOpacity>

            <View style={signinstyle.footer}>
              <Text style={signinstyle.footerText}>
                Already have an account?{" "}
                <Text style={signinstyle.linkText}>Sign In</Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}