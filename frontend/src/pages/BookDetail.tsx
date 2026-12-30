import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Star, Plus } from "lucide-react";
import { getBookById } from "../services/api";

interface Book {
  id: number;
  title: string;
  author: string;
  cover: string;
  rating: number;
  pages: number;
  genre: string;
  status: "read" | "reading" | "want-to-read";
}

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        setLoading(true);
        const data = await getBookById(Number(id));
        setBook(data);
        setError(null);
      } catch (err) {
        setError("Book not found or failed to load.");
      } finally {
        setLoading(false);
      }
    };

    fetchBook();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">{error || "Book not found"}</p>
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-blue-500 hover:text-blue-600"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 max-w-md mx-auto p-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 p-4"
      >
        <ArrowLeft size={20} />
        Go Back
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex gap-4">
          <div className="w-28 h-40 bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <img
              src={book.cover}
              alt={book.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-gray-800 mb-1">
              {book.title}
            </h1>

            <p className="text-sm text-gray-600 mb-3">by {book.author}</p>

            <div className="flex items-center text-sm text-gray-500 mb-3">
              <Star size={16} className="text-yellow-400 mr-1" />
              {book.rating}
            </div>

            <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
              {book.genre}
            </span>
          </div>
        </div>

        <div className="border-t border-gray-100 mt-4 pt-4">
          <p className="text-sm text-gray-500">Pages</p>
          <p className="font-semibold text-gray-800">{book.pages} pages</p>
        </div>

        <button
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700
             text-white font-medium py-3 px-4 rounded-lg
             flex items-center justify-center gap-2
             transition-colors"
        >
          <Plus size={20} />
          Add to Library
        </button>
      </div>
    </div>
  );
};

export default BookDetail;
