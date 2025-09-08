// app/(tabs)/settings.tsx
import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";

export default function SettingsScreen() {
  const user = auth.currentUser;

  return (
    <View style={styles.container}>
      <Text style={styles.email}>{user?.email}</Text>
      <Button title="Sign Out" onPress={() => signOut(auth)} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 20 },
  email: { fontSize: 18, fontWeight: "bold" },
});
