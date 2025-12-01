import { useEffect, useState } from "react";

const STORAGE_KEY = "reviews_list";

function App() {
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState("");
  const [reviews, setReviews] = useState([]);

  // Load reviews from localStorage on first render
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setReviews(JSON.parse(stored));
    }
  }, []);

  // Save reviews to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !comment.trim() || !rating) return;

    const newReview = {
      id: Date.now(),
      username: username.trim(),
      comment: comment.trim(),
      rating,
      time: new Date().toLocaleString(),
    };

    // Newest review on top
    setReviews((prev) => [newReview, ...prev]);

    // clear inputs
    setUsername("");
    setComment("");
    setRating("");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-8">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">
        Review System
      </h1>

      <div className="w-full max-w-5xl flex flex-col md:flex-row gap-6 px-4">
        {/* Form */}
        <div className="md:w-1/3 bg-white rounded-xl shadow p-5">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">
            Add a Review
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700">
                Username
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700">
                Comment
              </label>
              <textarea
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your review..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1 text-slate-700">
                Rating
              </label>
              <select
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="">Select rating</option>
                <option value="1">1 ⭐</option>
                <option value="2">2 ⭐</option>
                <option value="3">3 ⭐</option>
                <option value="4">4 ⭐</option>
                <option value="5">5 ⭐</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 text-white text-sm font-semibold py-2 hover:bg-blue-700 active:scale-[0.98] transition"
            >
              Submit Review
            </button>
          </form>
        </div>

        {/* Reviews Box */}
        <div className="md:w-2/3 bg-white rounded-xl shadow p-5 max-h-[75vh] overflow-y-auto">
          <h2 className="text-xl font-semibold mb-4 text-slate-800">
            Reviews
          </h2>

          {reviews.length === 0 ? (
            <p className="text-sm text-slate-500 italic">
              No reviews yet. Be the first to add one!
            </p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="border border-slate-200 rounded-lg p-3"
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-slate-800">
                      {review.username}
                    </span>
                    <span className="text-sm text-amber-500 font-medium">
                      Rating: {review.rating} ⭐
                    </span>
                  </div>
                  <div className="text-xs text-slate-400 mb-1">
                    Submitted at: {review.time}
                  </div>
                  <p className="text-sm text-slate-700">{review.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
