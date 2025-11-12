import { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";

export default function ChatScreen() {
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const messagesQuery = useQuery({
    queryKey: ["chat", "thread", "main"],
    queryFn: () => trpc.chat.history.query({ threadId: "thread_main" })
  });

  const mutation = useMutation({
    mutationFn: (value: string) => trpc.chat.send.mutate({ threadId: "thread_main", content: value }),
    onSuccess: () => {
      setContent("");
      queryClient.invalidateQueries({ queryKey: ["chat", "thread", "main"] });
    }
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Messagerie</Text>
      <FlatList
        style={styles.list}
        data={messagesQuery.data ?? []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.message}>
            <Text style={styles.author}>{item.authorId}</Text>
            <Text>{item.content}</Text>
            <Text style={styles.date}>{new Date(item.createdAt).toLocaleString()}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={content}
          onChangeText={setContent}
          placeholder="Écrire un message"
        />
        <Button title="Envoyer" onPress={() => mutation.mutate(content)} disabled={!content} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 12,
    backgroundColor: "#f4f3ff"
  },
  title: {
    fontSize: 24,
    fontWeight: "700"
  },
  list: {
    flex: 1
  },
  message: {
    padding: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 8
  },
  author: {
    fontWeight: "600"
  },
  date: {
    fontSize: 12,
    color: "#888"
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff"
  }
});
