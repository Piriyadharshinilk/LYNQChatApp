// src/types.ts
export type UserProfile = {
  uid: string;
  displayName?: string;
  email?: string;
  photoURL?: string;
  createdAt?: any; // Firestore Timestamp
};

export type Chat = {
  id: string;
  memberIds: string[];
  membersHash: string; // To easily find 1-on-1 chats
  lastMessage?: string;
  updatedAt?: any; // Firestore Timestamp
};

export type Message = {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  createdAt: any; // Firestore Timestamp
};
