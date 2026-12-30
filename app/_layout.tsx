import { Stack } from "expo-router";
import Navigation from "./navigation/myStack";

export default function RootLayout() {
  return <Stack screenOptions={
    {headerShown: false}
  }>
    <Navigation/>

  </Stack>;
}
