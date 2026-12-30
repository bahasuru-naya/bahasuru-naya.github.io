import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const CHAT_API_URL = import.meta.env.VITE_CHAT_API_URL?.trim()
const ChatMarkdown = lazy(() => import('./ChatMarkdown'))
const SUGGESTED_QUESTIONS = [
  'Why hire Bahasuru & what roles is he targeting?',
  'What has he built with AI?',
  'Tell me about his research',
  'What is he working on with hardware?',
]
const GREETING = {
  role: 'assistant',
  content: "Hi, I'm Bahasuru's portfolio assistant. Ask me about his projects, research, skills, or education.",
}

export default function AboutChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([GREETING])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef(null)
  const closeButtonRef = useRef(null)
  const launcherRef = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    closeButtonRef.current?.focus()
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        window.requestAnimationFrame(() => launcherRef.current?.focus())
      }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ block: 'end' })
  }, [isOpen, messages, isSending])

  const sendMessage = async (question = input) => {
    const content = question.trim()
    if (!content || isSending) return
    if (!CHAT_API_URL) {
      setError('Chat is not connected yet. Set VITE_CHAT_API_URL to your Cloudflare Worker endpoint.')
      return
    }

    const userMessage = { role: 'user', content }
    const conversation = [...messages, userMessage]
    setMessages(conversation)
    setInput('')
    setError('')
    setIsSending(true)

    try {
      const response = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversation.slice(-11) }),
      })
      if (!response.headers.get('content-type')?.includes('application/json')) {
        throw new Error('The chat service returned an unexpected response. Check VITE_CHAT_API_URL and try again.')
      }
      const result = await response.json()
      if (!response.ok) {
        throw new Error(result.error || `Chat request failed (${response.status}).`)
      }
      if (typeof result.reply !== 'string' || !result.reply.trim()) {
        throw new Error('The chat service returned an empty reply.')
      }
      setMessages((current) => [...current, { role: 'assistant', content: result.reply }])
    } catch (sendError) {
      setError(
        sendError instanceof TypeError
          ? 'Could not reach the chat service. Check the Worker URL and try again.'
          : sendError.message,
      )
    } finally {
      setIsSending(false)
      inputRef.current?.focus()
    }
  }

  const resetConversation = () => {
    setMessages([GREETING])
    setError('')
    setInput('')
  }

  return (
    <div className="about-chat">
      {isOpen && (
        <button
          type="button"
          className="about-chat__scrim"
          aria-label="Close chat"
          onClick={() => {
            setIsOpen(false)
            window.requestAnimationFrame(() => launcherRef.current?.focus())
          }}
        />
      )}
      <section
        id="about-chat-panel"
        className="about-chat__panel"
        aria-label="Chat with Bahasuru's portfolio assistant"
        aria-modal="true"
        role="dialog"
        data-lenis-prevent=""
        hidden={!isOpen}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return
          const focusable = event.currentTarget.querySelectorAll(
            'button:not(:disabled), input:not(:disabled)',
          )
          const first = focusable[0]
          const last = focusable[focusable.length - 1]
          if (!first || !last) return
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first.focus()
          }
        }}
      >
        <header className="about-chat__header">
          <div className="about-chat__identity">
            <span className="about-chat__mark" aria-hidden="true">BN</span>
            <span>
              <strong>Ask about Bahasuru</strong>
              <span className="about-chat__availability">
                <span aria-hidden="true" />
                Portfolio assistant
              </span>
            </span>
          </div>
          <div className="about-chat__controls">
            <button
              type="button"
              className="about-chat__icon-button"
              aria-label="Start a new conversation"
              title="New conversation"
              onClick={resetConversation}
            >
              ↺
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              className="about-chat__icon-button"
              aria-label="Close chat"
              onClick={() => {
                setIsOpen(false)
                window.requestAnimationFrame(() => launcherRef.current?.focus())
              }}
            >
              ×
            </button>
          </div>
        </header>

        <div className="about-chat__transcript" aria-live="polite" aria-relevant="additions">
          {isOpen && messages.map((message, index) => (
            <div
              key={`${index}-${message.role}`}
              className={`about-chat__message about-chat__message--${message.role}`}
            >
              {message.role === 'assistant' ? (
                <Suspense fallback={message.content}>
                  <ChatMarkdown content={message.content} />
                </Suspense>
              ) : (
                message.content
              )}
            </div>
          ))}

          {messages.length === 1 && (
            <div className="about-chat__suggestions" aria-label="Suggested questions">
              <span>Try asking</span>
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendMessage(question)}
                  disabled={isSending}
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {isSending && (
            <div className="about-chat__message about-chat__message--assistant about-chat__typing">
              <span /><span /><span />
              <span className="visually-hidden">Bahasuru's assistant is replying</span>
            </div>
          )}
          {error && <p className="about-chat__error" role="alert">{error}</p>}
          <div ref={messagesEndRef} />
        </div>

        <form
          className="about-chat__composer"
          onSubmit={(event) => {
            event.preventDefault()
            sendMessage()
          }}
        >
          <label className="visually-hidden" htmlFor="about-chat-input">
            Ask a question about Bahasuru
          </label>
          <input
            ref={inputRef}
            id="about-chat-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about projects, research..."
            maxLength={1000}
            disabled={isSending}
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={isSending || !input.trim()}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 9.2 16.5 3 11 17l-2.2-5.3L3 9.2Z" />
              <path d="m8.8 11.7 4.1-4.1" />
            </svg>
          </button>
        </form>
        <p className="about-chat__footnote">Answers are based on the information in this portfolio.</p>

      </section>

      <button
        ref={launcherRef}
        type="button"
        className="about-chat__launcher"
        aria-label="Ask about me"
        aria-expanded={isOpen}
        aria-controls="about-chat-panel"
        aria-haspopup="dialog"
        onClick={() => setIsOpen(true)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5.5h16v11H9l-5 3v-14Z" />
          <path d="M8 10h8M8 13.5h5" />
        </svg>
        <span>Ask about me</span>
      </button>
    </div>
  )
}
