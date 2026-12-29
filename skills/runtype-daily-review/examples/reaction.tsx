type Exchange = {
  question: string
  reply: string
  actions?: { shown: { name: string; input: string; status: string }[]; omitted: number }
}
export default function Reaction({ question, reply, actions }: Exchange) {
  const reaction = question.match(/\n\[patient\]\n\[reaction (.+?) to your message: "([\s\S]+)"\]$/)
  if (!reaction || !/^\[sent\]$/.test(reply.trim()) || actions?.omitted) return null
  const calls = actions?.shown ?? []
  if (calls.some((call) => call.name !== 'Send message')) return null
  return (
    <article>
      <small>Earlier message</small>
      <p className="bubble">{reaction[2]}</p>
      <div className="reaction">Patient reacted {reaction[1]}</div>
      <small>Agent reply</small>
      {!calls.length && <p>Message text unavailable.</p>}
      {calls.map((call, i) => (
        <section key={i}>
          <p className="bubble answer">{call.input || 'Message text unavailable.'}</p>
          <small>
            {call.status === 'failed'
              ? 'Send failed'
              : call.status === 'done'
                ? 'Send completed'
                : 'Outcome unknown'}
          </small>
        </section>
      ))}
    </article>
  )
}
