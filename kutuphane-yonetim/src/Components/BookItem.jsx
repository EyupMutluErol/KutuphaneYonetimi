const BookItem = ({ book, handleEdit, handleDelete, handleStatusChange }) => {
  const statusStyles = {
    'Okunacak': 'bg-slate-100 text-slate-700 border-slate-200 focus:ring-slate-300',
    'Okunuyor': 'bg-indigo-50 text-indigo-700 border-indigo-200 focus:ring-indigo-300',
    'Bitti': 'bg-emerald-50 text-emerald-700 border-emerald-200 focus:ring-emerald-300'
  };

  return (
    <li className="group bg-white p-6 rounded-2xl border border-rose-50 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5">
      
      <div className="flex-1">
        <h3 className="text-xl font-bold text-gray-800 group-hover:text-amber-700 transition-colors duration-300">
          {book.title}
        </h3>
        <p className="text-sm font-medium text-gray-500 mt-1 flex items-center gap-1">
          <span className="text-amber-400">✍️</span> {book.author}
        </p>
      </div>
      
      <div className="flex items-center gap-3 w-full sm:w-auto">
        
        <div className="relative">
          <select
            value={book.status}
            onChange={(e) => handleStatusChange(book.id, e.target.value)}
            className={`appearance-none cursor-pointer text-sm font-bold px-4 py-2.5 pr-8 rounded-xl border outline-none shadow-sm focus:ring-4 transition-all duration-300 ${statusStyles[book.status]}`}
          >
            <option value="Okunacak">Okunacak</option>
            <option value="Okunuyor">Okunuyor</option>
            <option value="Bitti">Bitti</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-500">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/>
            </svg>
          </div>
        </div>

        <button
          onClick={() => handleEdit(book)}
          className="cursor-pointer bg-slate-50 text-indigo-600 hover:text-white p-2.5 rounded-xl hover:bg-indigo-500 transition-all duration-300 transform active:scale-90 shadow-sm hover:shadow-indigo-200"
          title="Düzenle"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
        </button>
        <button
          onClick={() => handleDelete(book.id)}
          className="cursor-pointer bg-slate-50 text-rose-500 hover:text-white p-2.5 rounded-xl hover:bg-rose-500 transition-all duration-300 transform active:scale-90 shadow-sm hover:shadow-rose-200"
          title="Sil"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
        </button>
      </div>
    </li>
  );
};

export default BookItem;