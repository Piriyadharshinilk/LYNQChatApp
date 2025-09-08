// src/lib/chat.ts
import {
  addDoc, collection, doc, getDocs, onSnapshot,
  orderBy, query, serverTimestamp, setDoc, updateDoc, where, limit
} from "firebase/firestore";
import { db } from "../../firebase"; // Assumes firebase.ts is in the root
import type { Chat, Message, UserProfile } from "../types";

const chatsCol = collection(db, "chats");
const usersCol = collection(db, "users");

// Helper to create a consistent ID for a 1-on-1 chat
const sortedHash = (a: string, b: string) => [a, b].sort().join("_");

// Finds an existing chat between two users or creates a new one
export async function getOrCreateChatWith(myId: string, otherId: string) {
  const hash = sortedHash(myId, otherId);
  const q = query(chatsCol, where("membersHash", "==", hash), limit(1));
  
  const snap = await getDocs(q);
  if (!snap.empty) {
    const docSnap = snap.docs[0];
    return { id: docSnap.id, ...(docSnap.data() as Chat) };
  } else {
    const newRef = doc(chatsCol);
    const newChat: Omit<Chat, "id"> = {
      memberIds: [myId, otherId],
      membersHash: hash,
      lastMessage: "",
      updatedAt: serverTimestamp(),
    };
    await setDoc(newRef, newChat);
    return { id: newRef.id, ...newChat } as Chat;
  }
}

// Listens to all chats for the current user
export function listenToChatsForUser(uid: string, callback: (chats: Chat[]) => void) {
  const q = query(chatsCol, where("memberIds", "array-contains", uid), orderBy("updatedAt", "desc"));
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map(d => ({ id: d.id, ...(d.data() as Chat) }));
    callback(items);
  });
}

// Listens to all registered users (for the Contacts screen)
export function listenToUsers(callback: (users: UserProfile[]) => void) {
  const q = query(usersCol, orderBy("displayName"));
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map(d => ({ uid: d.id, ...(d.data() as UserProfile) }));
    callback(items);
  });
}

// Listens to all messages within a specific chat
export function listenToMessages(chatId: string, callback: (messages: Message[]) => void) {
  const messagesPath = collection(db, "chats", chatId, "messages");
  const q = query(messagesPath, orderBy("createdAt", "desc"));
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map(d => ({ id: d.id, ...(d.data() as Message) }));
    callback(items);
  });
}

// Sends a new message and updates the chat's last message
export async function sendMessage(chatId: string, senderId: string, text: string) {
  const messagesPath = collection(db, "chats", chatId, "messages");
  await addDoc(messagesPath, {
    chatId,
    senderId,
    text,
    createdAt: serverTimestamp(),
  });

  await updateDoc(doc(db, "chats", chatId), {
    lastMessage: text,
    updatedAt: serverTimestamp(),
  });
}
