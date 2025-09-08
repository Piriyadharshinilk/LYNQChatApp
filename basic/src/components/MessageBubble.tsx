import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MessageBubble({ text, isMe }: { text: string; isMe: boolean; }) {
  return (
    <View style={[styles.container, isMe ? styles.myMessage : styles.theirMessage]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: "80%",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 16,
    marginVertical: 4,
  },
  myMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#007AFF", // Blue for "me"
  },
  theirMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#E5E5EA", // Gray for "them"
  },
  text: {
    fontSize: 16,
    color: "white",
  },
});
