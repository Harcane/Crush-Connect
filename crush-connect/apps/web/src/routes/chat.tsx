import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { trpc } from "../utils/trpc";
import { Card, Button } from "@crush/ui";

export function ChatScreen() {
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
    <div style={{ padding: "2rem", display: "grid", gap: "1rem", height: "100%", maxWidth: 720, margin: "0 auto" }}>
      <h1>Messagerie</h1>
      <Card>
        <div style={{ display: "grid", gap: "0.75rem", maxHeight: "400px", overflowY: "auto" }}>
          {messagesQuery.data?.map((message) => (
            <div key={message.id} style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <strong>{message.authorId}</strong>
              <span>{message.content}</span>
              <small>{new Date(message.createdAt).toLocaleString()}</small>
            </div>
          )) ?? <p>Aucun message pour l’instant.</p>}
        </div>
        <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
          <input
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Écrire un message"
            style={{ flex: 1, padding: "0.75rem", borderRadius: "12px", border: "1px solid #ccc" }}
          />
          <Button onClick={() => mutation.mutate(content)} disabled={mutation.isPending || !content}>
            Envoyer
          </Button>
        </div>
      </Card>
    </div>
  );
}
