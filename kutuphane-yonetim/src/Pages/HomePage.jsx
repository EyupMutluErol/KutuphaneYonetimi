import { useState, useEffect } from 'react';
import BookForm from '../Components/BookForm';
import BookList from '../Components/BookList';
import { INITIAL_BOOKS } from '../Interfaces/constants';

const HomePage = () => {
  const [books, setBooks] = useState(() => {
    const savedBooks = localStorage.getItem('digital-library');
    return savedBooks ? JSON.parse(savedBooks) : INITIAL_BOOKS;
  });
  
  const [bookData, setBookData] = useState({ title: '', author: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem('digital-library', JSON.stringify(books));
  }, [books]);

  const handleAddBook = (e) => {
    e.preventDefault();
    if (!bookData.title.trim() || !bookData.author.trim()) return;

    if (editId) {
      const updatedBooks = books.map((book) =>
        book.id === editId ? { ...book, title: bookData.title, author: bookData.author } : book
      );
      setBooks(updatedBooks);
      setEditId(null);
    } else {
      const newBook = {
        id: Date.now(),
        title: bookData.title,
        author: bookData.author,
        status: 'Okunacak',
      };
      setBooks([newBook, ...books]);
    }
    setBookData({ title: '', author: '' }); 
  };

  const handleDelete = (id) => {
    const filteredBooks = books.filter((book) => book.id !== id);
    setBooks(filteredBooks);
  };

  const handleEdit = (book) => {
    setEditId(book.id);
    setBookData({ title: book.title, author: book.author });
  };

  const handleStatusChange = (id, newStatus) => {
    const updatedBooks = books.map((book) => 
      book.id === id ? { ...book, status: newStatus } : book
    );
    setBooks(updatedBooks);
  };

  const totalBooks = books.length;
  const readBooks = books.filter(b => b.status === 'Bitti').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 py-12 px-4 font-sans selection:bg-amber-200">
      <div className="max-w-4xl mx-auto">
        
        <div className="mb-12 text-center transform transition-all duration-500 hover:scale-105">
          <h1 className="text-5xl font-black mb-4 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-rose-600 drop-shadow-sm">
            Dijital Kütüphanem
          </h1>
          
          <div className="inline-flex items-center gap-4 bg-white/60 backdrop-blur-md px-6 py-2 rounded-full shadow-sm border border-white/50 text-sm font-medium text-amber-800">
            <span className="flex items-center gap-1">
              📚 <b className="text-amber-900">{totalBooks}</b> Kitap
            </span>
            <span className="w-1 h-1 rounded-full bg-amber-300"></span>
            <span className="flex items-center gap-1">
              ✨ <b className="text-rose-600">{readBooks}</b> Okundu
            </span>
          </div>
        </div>

        <BookForm
          bookData={bookData}
          setBookData={setBookData}
          handleAddBook={handleAddBook}
          editId={editId}
        />

        <BookList
          books={books}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          handleStatusChange={handleStatusChange}
        />

      </div>
    </div>
  );
};

export default HomePage;