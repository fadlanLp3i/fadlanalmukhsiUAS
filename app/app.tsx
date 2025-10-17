import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./Login";
import HomeScreen from "./Home";
import UserScreen from "./users";
import ProductScreen from "./Product";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="User"
          component={UserScreen}
          options={{ title: "Daftar User" }}
        />
        <Stack.Screen
          name="Product"
          component={ProductScreen}
          options={{ title: "Daftar Produk" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
