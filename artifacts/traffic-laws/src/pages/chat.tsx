import { useState, useRef, useEffect } from "react";
import { useJurisdictionStore } from "@/hooks/use-jurisdiction";
import { useChatQuery, ChatRequestConversationHistoryItem, ChatRequestConversationHistoryItemRole } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageSquare, Send, BookOpen, AlertCircle } from "lucide-react";
import { useOffline } from "@/hooks/use-offline";
import { cn } from "@/lib/utils";

export default function Chat() {
  const { countryCode, stateCode, cityCode } = useJurisdictionStore();
  const isOffline = useOffline();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<ChatRequestConversationHistoryItem[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const chatMutation = useChatQuery();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, chatMutation.isPending]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isOffline || chatMutation.isPending) return;

    const userMessage = input.trim();
    setInput("");

    const newHistory = [
      ...history,
      { role: "user" as ChatRequestConversationHistoryItemRole, content: userMessage }
    ];
    setHistory(newHistory);

    try {
      const response = await chatMutation.mutateAsync({
        data: {
          message: userMessage,
          jurisdictionContext: { countryCode, stateCode, cityCode },
          conversationHistory: history,
        }
      });

      setHistory([
        ...newHistory,
        { role: "assistant" as ChatRequestConversationHistoryItemRole, content: response.reply }
      ]);
    } catch (error) {
      console.error(error);
      // Don't append error message to history to keep it clean, maybe show a toast
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="py-6 flex flex-col h-[calc(100vh-140px)] animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground uppercase flex items-center gap-2 mb-2">
          <MessageSquare className="h-8 w-8 text-primary" />
          AI Legal Help
        </h1>
        <div className="dashed-yellow-divider my-4"></div>
      </div>

      <div className="flex-1 bg-card border-2 border-card-border rounded-xl shadow-md overflow-hidden flex flex-col">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 opacity-70">
              <MessageSquare className="h-16 w-16 text-muted-foreground mb-4" />
              <h2 className="text-xl font-bold uppercase text-foreground mb-2">Ask TrafficIQ</h2>
              <p className="text-muted-foreground font-medium max-w-md">
                Ask questions in plain English about traffic rules, fines, or procedures in your jurisdiction.
              </p>
              
              <div className="mt-8 space-y-2 w-full max-w-md">
                {["What's the fine for jumping a red light?", "Can police seize my vehicle for wrong parking?", "What documents must I carry?"].map((q, i) => (
                  <Button 
                    key={i} 
                    variant="outline" 
                    className="w-full justify-start text-left h-auto py-3 px-4 border-2 whitespace-normal"
                    onClick={() => handleSuggestedQuestion(q)}
                    disabled={isOffline}
                  >
                    {q}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((msg, index) => (
                <div 
                  key={index} 
                  className={cn(
                    "max-w-[85%] rounded-xl p-4 font-medium",
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground ml-auto rounded-tr-none border-2 border-primary-border" 
                      : "bg-background text-foreground border-2 border-border rounded-tl-none"
                  )}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              ))}
              
              {chatMutation.isPending && (
                <div className="bg-background text-foreground border-2 border-border rounded-xl rounded-tl-none p-4 max-w-[85%] font-medium flex items-center gap-2">
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce" />
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-75" />
                  <div className="h-2 w-2 bg-primary rounded-full animate-bounce delay-150" />
                </div>
              )}

              {chatMutation.isError && (
                <div className="bg-destructive/10 text-destructive border-2 border-destructive rounded-xl p-4 max-w-[85%] font-medium flex items-start gap-2">
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <p>Failed to get a response. Please try again.</p>
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        {chatMutation.data?.suggestedQuestions && chatMutation.data.suggestedQuestions.length > 0 && !chatMutation.isPending && history[history.length-1]?.role === "assistant" && (
          <div className="p-3 bg-muted border-t-2 border-border overflow-x-auto hide-scrollbar flex gap-2">
            {chatMutation.data.suggestedQuestions.map((q, i) => (
              <Button 
                key={i} 
                variant="secondary" 
                size="sm" 
                className="whitespace-nowrap border-2 font-bold"
                onClick={() => handleSuggestedQuestion(q)}
                disabled={isOffline || chatMutation.isPending}
              >
                {q}
              </Button>
            ))}
          </div>
        )}

        {chatMutation.data?.sources && chatMutation.data.sources.length > 0 && !chatMutation.isPending && history[history.length-1]?.role === "assistant" && (
          <div className="p-3 bg-background border-t-2 border-border text-xs font-bold uppercase text-muted-foreground flex items-start gap-2">
            <BookOpen className="h-4 w-4 shrink-0" />
            <div>
              <span className="block mb-1">Sources:</span>
              <ul className="space-y-1">
                {chatMutation.data.sources.map((s, i) => (
                  <li key={i} className="text-foreground">{s.section}: {s.title}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="p-3 bg-card border-t-2 border-card-border">
          <form onSubmit={handleSubmit} className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isOffline ? "Offline mode active..." : "Type your legal question..."}
              className="flex-1 border-2 border-input h-14 bg-background font-bold text-base"
              disabled={isOffline || chatMutation.isPending}
              data-testid="input-chat"
            />
            <Button 
              type="submit" 
              size="icon" 
              className="h-14 w-14 border-2 shrink-0" 
              disabled={!input.trim() || isOffline || chatMutation.isPending}
              data-testid="btn-send-chat"
            >
              <Send className="h-6 w-6" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
