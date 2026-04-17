import BroadcastComposer from "@/components/chats/BroadcastComposer"
import ChatInput from "@/components/chats/ChatInput"
import ChatList from "@/components/chats/ChatList"
import { useAppContext } from "@/context/AppContext"
import useResponsive from "@/hooks/useResponsive"

const ChatsView = () => {
    const { viewHeight } = useResponsive()
    const { users, currentUser } = useAppContext()

    const isAdmin =
        users.length > 0 && users[0].username === currentUser.username

    return (
        <div
            className="flex max-h-full min-h-[400px] w-full flex-col gap-2 p-4"
            style={{ height: viewHeight }}
        >
            <h1 className="view-title">Group Chat</h1>
            <ChatList />
            {isAdmin && <BroadcastComposer />}
            <ChatInput />
        </div>
    )
}

export default ChatsView
