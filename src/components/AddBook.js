import React, { useState } from 'react';
import { useMutation } from '@apollo/client/react';
import { ADD_BOOK } from '../graphql/mutations';
import { GET_BOOKS } from '../graphql/queries';

export default function AddBook() {
  const [form, setForm] = useState({ title: '', author: '', genre: '', year: '' });
  const [addBook] = useMutation(ADD_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    addBook({ variables: { ...form, year: parseInt(form.year) || null } });
    setForm({ title: '', author: '', genre: '', year: '' });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Book</h2>
      <input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        required
      />
      <input
        placeholder="Author"
        value={form.author}
        onChange={(e) => setForm({ ...form, author: e.target.value })}
        required
      />
      <input
        placeholder="Genre"
        value={form.genre}
        onChange={(e) => setForm({ ...form, genre: e.target.value })}
      />
      <input
        placeholder="Year"
        type="number"
        value={form.year}
        onChange={(e) => setForm({ ...form, year: e.target.value })}
      />
      <button type="submit">Add</button>
    </form>
  );
}
