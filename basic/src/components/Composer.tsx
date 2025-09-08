import React, { useState } from "react";
import { View, TextInput, Pressable, Text, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";

export default function Composer({ onSend }: { onSend: (text: string) => void }) {
  const [value, setValue] = useState("");

  const handleSend = () => {
    const trimmed = value.trim();
    if (trimmed) {
      onSend(trimmed);
      setValue("");
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={styles.container}>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Type a message..."
          style={styles.input}
          multiline
        />
        <Pressable onPress={handleSend} style={styles.sendButton}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row", alignItems: "center", padding: 8,
    borderTopWidth: 1, borderColor: "#eee", gap: 8,
  },
  input: {
    flex: 1, borderWidth: 1, borderColor: "#ddd",
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, fontSize: 16,
  },
  sendButton: {
    backgroundColor: "#007AFF", paddingHorizontal: 16,
    paddingVertical: 10, borderRadius: 20,
  },
  sendText: { color: "white", fontWeight: "600" },
});
