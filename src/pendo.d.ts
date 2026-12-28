interface PendoTrackAgentMetadata {
  agentId: string;
  conversationId: string;
  messageId: string;
  content: string;
  modelUsed?: string;
  suggestedPrompt?: boolean;
  toolsUsed?: string[];
  fileUploaded?: boolean;
}

declare const pendo: {
  track: (eventName: string, properties?: Record<string, string | number | boolean>) => void;
  trackAgent: (
    eventType: 'prompt' | 'agent_response' | 'user_reaction',
    metadata: PendoTrackAgentMetadata
  ) => void;
};
