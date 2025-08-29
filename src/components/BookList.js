import React from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_BOOKS } from '../graphql/queries';
import { DELETE_BOOK } from '../graphql/mutations';

export default function BookList() {
  const { loading, error, data } = useQuery(GET_BOOKS);
  const [deleteBook] = useMutation(DELETE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  if (loading) return <p>Loading books...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h2>Books</h2>
      <ul>
        {data.books.map(book => (
          <li key={book.id}>
            <strong>{book.title}</strong> by {book.author} ({book.year})
            <button onClick={() => deleteBook({ variables: { id: book.id } })}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
