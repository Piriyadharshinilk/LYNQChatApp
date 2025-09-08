// app/(tabs)/index.tsx
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";
import { auth } from "../../firebase";
import { listenToChatsForUser } from "../../src/lib/chat";
import type { Chat } from "../../src/types";

export default function ChatsScreen() {
  const [chats, setChats] = useState<Chat[]>([]);
  const currentUser = auth.currentUser;

  useEffect(() => {
    if (!currentUser) return;
    const unsub = listenToChatsForUser(currentUser.uid, setChats);
    return unsub;
  }, [currentUser]);
  
  return (
    <FlatList
      data={chats}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Link href={`/chat/${item.id}`} asChild>
          <Pressable style={styles.itemContainer}>
            <Text style={styles.itemTitle}>Chat with {item.memberIds.find(id => id !== currentUser?.uid)?.substring(0,6)}...</Text>
            <Text style={styles.itemSubtitle}>{item.lastMessage || "No messages yet"}</Text>
          </Pressable>
        </Link>
      )}
    />
  );
}
const styles = StyleSheet.create({
  itemContainer: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: "#eee" },
  itemTitle: { fontSize: 16, fontWeight: "600" },
  itemSubtitle: { color: "#666" },
});
