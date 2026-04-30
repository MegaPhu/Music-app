import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { FavoriteProvider } from "./contexts/FavoriteContext";
import {
  useFonts,
  Poppins_400Regular,
  Poppins_700Bold,
} from "@expo-google-fonts/poppins";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { appstyle } from "./Mystyle/appstyle";
import Home from "./Myapp/Home";
import Login from "./Myapp/Login";
import Signup from "./Myapp/Signup";
import Slavafunk from "./Myapp/Slavafunk";
import Noeraamor from "./Myapp/Noeraamor";
import Passo from "./Myapp/Passo";
import Next from "./Myapp/Next";
import Matushka from "./Myapp/Matushka";
import Infernal from "./Myapp/Infernal";
import Canto from "./Myapp/Canto";
import Xonada from "./Myapp/Xonada";
import Bailao from "./Myapp/Bailao";
import Voltaje from "./Myapp/Voltaje";
import Luna from "./Myapp/Luna";
import Tomada from "./Myapp/Tomada";
import Beleza from "./Myapp/Beleza";
import Avangard from "./Myapp/Avangard";
import Praia from "./Myapp/Praia";
import Kamin from "./Myapp/Kamin";
import Love from "./Myapp/Love";
import Blue from "./Myapp/Blue";
import Smile from "./Myapp/Smile";
import Impossible from "./Myapp/Impossible";
import Sweater from "./Myapp/Sweater";
import Alnacer from "./Myapp/Alnacer";
import Shameless from "./Myapp/Shameless";
import Maimes from "./Myapp/Maimes";
import Burn from "./Myapp/Burn";
import King from "./Myapp/King";

const Stack = createNativeStackNavigator();

function MainScreen({ navigation }) {
  let [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return (
      <View style={appstyle.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <LinearGradient
        colors={["#00000f", "#2a004b", "#ffb6c1"]}
        style={appstyle.container}
      >
        <StatusBar
          barStyle="light-content"
          translucent
          backgroundColor="transparent"
        />

        {/* โลโก้และชื่อแอป */}
        <View style={appstyle.headerSection}>
          <Image
            source={require("./assets/Iconapp.png")}
            style={appstyle.logo}
          />

          <Text style={appstyle.appTitle}>Phui Music App</Text>
          <Text style={appstyle.appSubtitle}>
            Enjoy your favorite music in MP3 formats
          </Text>
        </View>

        {/* ส่วนของปุ่มไปหน้าlogin */}
        <View style={appstyle.buttonSection}>
          <TouchableOpacity
            style={appstyle.primaryButton}
            onPress={() => navigation.navigate("Login")} 
          >
            <Text style={appstyle.primaryButtonText}>Get Started</Text>
          </TouchableOpacity>

          <View style={appstyle.secondaryButton}>
            <Text style={appstyle.secondaryButtonText}>
              USE EARPHONES FOR THE BEST EXPERIENCE
            </Text>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  );
}

export default function App() {
  return (
    <FavoriteProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main" component={MainScreen} />
          <Stack.Screen name="Login" component={Login} />
          <Stack.Screen name="Signup" component={Signup} />
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Slavafunk" component={Slavafunk} />
          <Stack.Screen name="Noeraamor" component={Noeraamor} />
          <Stack.Screen name="Passo" component={Passo} />
          <Stack.Screen name="Next" component={Next} />
          <Stack.Screen name="Matushka" component={Matushka} />
          <Stack.Screen name="Infernal" component={Infernal} />
          <Stack.Screen name="Canto" component={Canto} />
          <Stack.Screen name="Xonada" component={Xonada} />
          <Stack.Screen name="Bailao" component={Bailao} />
          <Stack.Screen name="Voltaje" component={Voltaje} />
          <Stack.Screen name="Luna" component={Luna} />
          <Stack.Screen name="Tomada" component={Tomada} />
          <Stack.Screen name="Beleza" component={Beleza} />
          <Stack.Screen name="Avangard" component={Avangard} />
          <Stack.Screen name="Praia" component={Praia} />
          <Stack.Screen name="Kamin" component={Kamin} />
          <Stack.Screen name="Love" component={Love} />
          <Stack.Screen name="Blue" component={Blue} />
          <Stack.Screen name="Smile" component={Smile} />
          <Stack.Screen name="Impossible" component={Impossible} />
          <Stack.Screen name="Sweater" component={Sweater} />
          <Stack.Screen name="Alnacer" component={Alnacer} />
          <Stack.Screen name="Shameless" component={Shameless} />
          <Stack.Screen name="Maimes" component={Maimes} />
          <Stack.Screen name="Burn" component={Burn} />
          <Stack.Screen name="King" component={King} />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoriteProvider>
  );
}
