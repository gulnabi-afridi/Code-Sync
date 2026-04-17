interface ChatMessage {
    id: string
    message: string
    username: string
    timestamp: string
    system?: boolean
}

const MAX_BROADCAST_LENGTH = 500

interface ChatContext {
    messages: ChatMessage[]
    setMessages: (
        messages: ChatMessage[] | ((messages: ChatMessage[]) => ChatMessage[]),
    ) => void
    isNewMessage: boolean
    setIsNewMessage: (isNewMessage: boolean) => void
    lastScrollHeight: number
    setLastScrollHeight: (lastScrollHeight: number) => void
}

export { ChatContext, ChatMessage, MAX_BROADCAST_LENGTH }
