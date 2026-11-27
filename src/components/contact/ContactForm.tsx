import { useId, useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

const fieldClass =
  'mt-2 w-full rounded-xl border border-signal-blue/25 bg-navy-900/60 px-4 py-3 text-base text-ink transition-colors duration-300 placeholder:text-mute/60 hover:border-signal-blue/45 focus:border-signal-cyan/60'

const labelClass =
  'block font-mono text-[11px] uppercase tracking-[0.2em] text-mute'

interface ContactFormProps {
  email: string
  note: string
}

/** Builds a mailto: link. There is no backend, so nothing is sent from the page. */
export function ContactForm({ email, note }: ContactFormProps) {
  const uid = useId()
  const [name, setName] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = name.trim()
    const finalSubject =
      subject.trim() || `Portfolio message from ${trimmedName}`
    const body = `${message.trim()}\n\n${trimmedName}`

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      finalSubject,
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>
            Your name
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className={fieldClass}
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor={`${uid}-subject`} className={labelClass}>
            Subject (optional)
          </label>
          <input
            id={`${uid}-subject`}
            type="text"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
            className={fieldClass}
            placeholder="What is this about?"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${uid}-message`}
          required
          rows={6}
          maxLength={1500}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className={`${fieldClass} resize-y`}
          placeholder="Write your message here"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-linear-to-r from-signal-blue to-signal-cyan px-7 py-3.5 text-base font-semibold text-void shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_46px_rgba(34,211,238,0.55)] active:scale-[0.97]"
        >
          Open in email app
          <Send
            size={18}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </button>
        <p className="max-w-sm text-xs leading-relaxed text-mute">{note}</p>
      </div>
    </form>
  )
}