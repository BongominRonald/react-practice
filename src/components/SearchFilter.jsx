import { useState } from 'react'

const topics = [
  'Components and props',
  'useState',
  'useEffect',
  'Lists and keys',
  'Forms and controlled inputs',
  'Lifting state up',
  'Context API',
  'Custom hooks',
  'React Router',
  'Performance and memoization',
]

function SearchFilter() {
  const [query, setQuery] = useState('')

  const results = topics.filter((topic) =>
    topic.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <section className="card">
      <h2>Search Filter</h2>
      <p className="hint">Derived state from a controlled input</p>

      <input
        type="search"
        placeholder="Search topics..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {results.length > 0 ? (
        <ul className="topic-list">
          {results.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
      ) : (
        <p className="empty">No topics match "{query}"</p>
      )}
    </section>
  )
}

export default SearchFilter
