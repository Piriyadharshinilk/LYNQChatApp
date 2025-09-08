// app/chat/[chatId].tsx
import React, { useEffect, useState } from "react";
import { View, FlatList, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { auth } from "../../firebase";
import { listenToMessages, sendMessage } from "../../src/lib/chat";
import type { Message } from "../../src/types";
import MessageBubble from "../../src/components/MessageBubble";
import Composer from "../../src/components/Composer";

export default function ChatPage() {
  const { chatId } = useLocalSearchParams<{ chatId: string }>();
  const [messages, setMessages] = useState<Message[]>([]);
  const currentUser = auth.currentUser;

  useEffect(() => {
    if (!chatId) return;
    const unsub = listenToMessages(chatId, setMessages);
    return unsub;
  }, [chatId]);

  const handleSend = (text: string) => {
    if (chatId && currentUser) {
      sendMessage(chatId, currentUser.uid, text);
    }
  };

  if (!chatId) return <Text>Chat not found.</Text>;
  
  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={messages}
        renderItem={({ item }) => <MessageBubble text={item.text} isMe={item.senderId === currentUser?.uid} />}
        keyExtractor={(item) => item.id}
        inverted // Shows latest messages at the bottom
        contentContainerStyle={{ padding: 10 }}
      />
      <Composer onSend={handleSend} />
    </View>
  );
}
