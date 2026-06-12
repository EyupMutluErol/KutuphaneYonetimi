const BookForm = ({ bookData, setBookData, handleAddBook, editId }) => {
  return (
    <form 
      onSubmit={handleAddBook} 
      className="bg-white/70 backdrop-blur-lg p-8 rounded-2xl shadow-xl border border-white/60 mb-10 transition-all duration-300 hover:shadow-2xl hover:bg-white/90"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="relative">
          <input
            type="text"
            required
            className="w-full bg-white/50 border border-amber-100 p-4 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-400 focus:bg-white transition-all duration-300 shadow-inner"
            placeholder="Kitap Adı..."
            value={bookData.title}
            onChange={(e) => setBookData({ ...bookData, title: e.target.value })}
          />
        </div>
        <div className="relative">
          <input
            type="text"
            required
            className="w-full bg-white/50 border border-amber-100 p-4 rounded-xl text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-400 focus:bg-white transition-all duration-300 shadow-inner"
            placeholder="Yazar Adı..."
            value={bookData.author}
            onChange={(e) => setBookData({ ...bookData, author: e.target.value })}
          />
        </div>
      </div>
      <button
        type="submit"
        className={`w-full text-white px-8 py-4 rounded-xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 font-bold tracking-wide cursor-pointer shadow-lg flex justify-center items-center gap-2 ${
          editId 
            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 hover:shadow-indigo-500/30' 
            : 'bg-gradient-to-r from-amber-500 to-rose-500 hover:shadow-rose-500/30'
        }`}
      >
        {editId ? '🔄 Kitabı Güncelle' : '✨ Kütüphaneye Ekle'}
      </button>
    </form>
  );
};

export default BookForm;