import { useEffect, useRef, useState } from "react";
import useAiChat from "../../hooks/useAiChat";
import "./ChatAi.css"

const welcomeMessage = {
    role: "ai",
    content:
        "Hello! Ask me about your expenses and goals, and I’ll analyze your data after approval.",
};
function ChatAi() {
    const { status, loading, fetchStatus, approveConsent, sendMessage } = useAiChat();
    const [text, setText] = useState("");
    const [messages, setMessages] = useState([welcomeMessage]);
    const chatRef = useRef(null);
    const source = "mixed";

    useEffect(() => {
        fetchStatus().catch(() => { });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [messages, status]);

    const onSend = async () => {
        const msg = text.trim();
        if (!msg) return;

        setMessages((m) => [...m, { role: "user", content: msg }]);
        setText("");

        try {
            const data = await sendMessage({
                message: msg,
                source,
                days: 30,
            });

            setMessages((m) => [
                ...m,
                { role: "ai", content: data.reply || "Done." },
            ]);
        } catch {
            setMessages((m) => [
                ...m,
                { role: "ai", content: "An error occurred. Please try again." },
            ]);
        }
    };

    const onKeyDown = (e) => {
        // Enter to send (Shift+Enter for newline)
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    };
    return (
        <div className="ai-page">
            <div className="ai-shell">
                <div className="ai-header">
                    <div className="ai-title">
                        <h2>AI Chat</h2>
                        <p>Expense + Goals Analysis (after approval)</p>
                    </div>


                </div>

                {!status ? (
                    <div className="ai-consent">
                        <div className="ai-consent-card">Loading...</div>
                    </div>
                ) : !status.aiConsent ? (
                    <div className="ai-consent">
                        <div className="ai-consent-card">
                            <h3>AI Permission</h3>
                            <p>
                                Do you allow us to use your transactions and goals to generate
                                analysis inside the chat? You can revoke consent later.
                            </p>
                            <div className="ai-consent-actions">
                                <button
                                    className="ai-btn primary"
                                    onClick={approveConsent}
                                    disabled={loading}
                                >
                                    I Agree
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="ai-chat" ref={chatRef}>
                            {messages.map((m, idx) => (
                                <div
                                    key={idx}
                                    className={`ai-bubble-row ${m.role === "user" ? "user" : "ai"
                                        }`}
                                >
                                    <div
                                        className={`ai-bubble ${m.role === "user" ? "user" : "ai"
                                            }`}
                                    >
                                        {m.content}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="ai-composer">
                            <div className="ai-composer-box">
                                <textarea
                                    className="ai-textarea"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    onKeyDown={onKeyDown}
                                    placeholder="Type your question here... (Enter to send, Shift+Enter for a new line)"
                                />
                                <button
                                    className="ai-send"
                                    onClick={onSend}
                                    disabled={loading || !text.trim()}
                                >
                                    Send
                                </button>
                            </div>
                            <div className="ai-meta" style={{ padding: "8px 2px 0" }}>
                                Note: The analysis may contain errors — verify before making decisions.
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default ChatAi
