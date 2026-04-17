import { useAppContext } from "@/context/AppContext"
import { useSocket } from "@/context/SocketContext"
import { MAX_BROADCAST_LENGTH } from "@/types/chat"
import { SocketEvent } from "@/types/socket"
import { formatDate } from "@/utils/formateDate"
import { FormEvent, useState } from "react"
import toast from "react-hot-toast"
import { LuMegaphone, LuX } from "react-icons/lu"
import { v4 as uuidV4 } from "uuid"

function BroadcastComposer() {
    const { socket } = useSocket()
    const { currentUser } = useAppContext()
    const [isOpen, setIsOpen] = useState(false)
    const [text, setText] = useState("")

    const close = () => {
        setIsOpen(false)
        setText("")
    }

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const value = text.trim()
        if (!value) {
            toast.error("Broadcast cannot be empty")
            return
        }
        if (value.length > MAX_BROADCAST_LENGTH) {
            toast.error(`Broadcast must be under ${MAX_BROADCAST_LENGTH} characters`)
            return
        }

        socket.emit(SocketEvent.BROADCAST_MESSAGE, {
            message: {
                id: uuidV4(),
                message: value,
                username: currentUser.username,
                timestamp: formatDate(new Date().toISOString()),
            },
        })
        close()
    }

    if (!isOpen) {
        return (
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="flex items-center justify-center gap-2 rounded-md border border-primary bg-dark p-2 text-sm text-primary hover:bg-darkHover"
                title="Send an announcement to everyone in the room"
            >
                <LuMegaphone size={18} />
                Broadcast announcement
            </button>
        )
    }

    const remaining = MAX_BROADCAST_LENGTH - text.length

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 rounded-md border border-primary bg-dark p-2"
        >
            <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <LuMegaphone size={16} />
                    Admin broadcast
                </span>
                <button
                    type="button"
                    onClick={close}
                    className="rounded p-1 text-white hover:bg-darkHover"
                    title="Cancel"
                >
                    <LuX size={16} />
                </button>
            </div>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={MAX_BROADCAST_LENGTH}
                rows={3}
                placeholder="Write an announcement for everyone in the room..."
                className="resize-none rounded-md border-none bg-darkHover p-2 text-sm text-white outline-none"
                autoFocus
            />
            <div className="flex items-center justify-between">
                <span
                    className={
                        "text-xs " +
                        (remaining < 0 ? "text-danger" : "text-white/60")
                    }
                >
                    {remaining} characters left
                </span>
                <button
                    type="submit"
                    disabled={!text.trim()}
                    className="rounded-md bg-primary px-3 py-1 text-sm text-black disabled:cursor-not-allowed disabled:opacity-50"
                >
                    Send to everyone
                </button>
            </div>
        </form>
    )
}

export default BroadcastComposer
