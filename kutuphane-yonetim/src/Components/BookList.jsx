import BookItem from './BookItem';

const BookList = ({ books, handleEdit, handleDelete, handleStatusChange }) => {
  if (books.length === 0) {
    return (
      <div className="text-center p-12 bg-white/60 backdrop-blur-sm rounded-3xl border-2 border-dashed border-amber-200 shadow-inner">
        <div className="text-6xl mb-4 opacity-50">📭</div>
        <h3 className="text-xl font-bold text-gray-700 mb-2">Kütüphanen Bomboş!</h3>
        <p className="text-gray-500">Yeni bir kitap ekleyerek bilgi serüvenine başla.</p>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-5">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          handleStatusChange={handleStatusChange}
        />
      ))}
    </ul>
  );
};

export default BookList;