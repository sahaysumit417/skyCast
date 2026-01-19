"use client";
import { useState } from 'react';

export default function SearchBar({ onSearch }: { onSearch: (city: string) => void }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) onSearch(input);
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '10px' }}>
      <input 
        type="text" 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter city..."
        style={{
          padding: '12px 20px',
          borderRadius: '10px',
          border: 'none',
          outline: 'none',
          fontSize: '1rem'
        }}
      />
      <button type="submit" style={{
        padding: '12px 24px',
        borderRadius: '10px',
        border: 'none',
        backgroundColor: '#3b82f6',
        color: 'white',
        fontWeight: 'bold',
        cursor: 'pointer'
      }}>
        Search
      </button>
    </form>
  );
}