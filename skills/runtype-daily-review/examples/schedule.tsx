import { marked } from 'marked'

export default function Schedule({ question, reply }: { question: string; reply: string }) {
  const [lead, table, ...rest] = marked.lexer(reply).filter((token) => token.type !== 'space')
  if (lead?.type !== 'paragraph' || table?.type !== 'table' || rest.length) return null
  return (
    <article>
      <p className="ask">{question}</p>
      <p>
        {lead.tokens.map((token, i) =>
          token.type === 'strong' ? <strong key={i}>{token.text}</strong> : token.raw
        )}
      </p>
      <table>
        <thead>
          <tr>
            {table.header.map((cell, i) => (
              <th key={i} scope="col">
                {cell.text}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>
                  {cell.tokens.map((t) => (t.type === 'link' ? t.text : t.raw)).join('')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </article>
  )
}
