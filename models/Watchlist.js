// ==============================================
// WATCHLIST MODEL
// ==============================================
// This model represents a movie saved to the
// user's watchlist — their "want to watch" list.
// Each entry stores the TMDB movie ID, title,
// and poster image path so we can display the
// watchlist without extra API calls.
// ==============================================

// Import mongoose for schema and model creation
const mongoose = require('mongoose');

// ------------------------------------------
// Define the Watchlist Schema
// ------------------------------------------
// This schema defines what a watchlist item
// looks like in the database.

const watchlistSchema = new mongoose.Schema({
  // userId: Links this watchlist item to a specific user.
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },

  // movieId: The unique numeric ID from TMDB.
  movieId: {
    type: Number,
    required: [true, 'Movie ID is required'],
  },

  // movieTitle: The name of the movie.
  // Stored so we can display the watchlist without
  // needing to call the TMDB API every time.
  movieTitle: {
    type: String,
    required: [true, 'Movie title is required'],
  },

  // posterPath: The relative path to the movie's
  // poster image on TMDB. For example: "/abc123.jpg"
  // The frontend will prepend the TMDB image base URL:
  // "https://image.tmdb.org/t/p/w500" + posterPath
  // Not required because some movies might not have posters.
  posterPath: {
    type: String,
  },

  // mediaType: Whether this is a movie or TV show.
  mediaType: {
    type: String,
    required: true,
    enum: ['movie', 'tv'],
  },

  // addedAt: When the movie was added to the watchlist.
  // Defaults to the current date/time automatically.
  addedAt: {
    type: Date,
    default: Date.now,
  },
});

// Compound Unique Index: ensures that the combination of userId + movieId + mediaType is unique.
// This allows different users to add the same movie to their watchlists, while preventing
// a user from adding the same movie/TV show multiple times.
watchlistSchema.index({ userId: 1, movieId: 1, mediaType: 1 }, { unique: true });

// ------------------------------------------
// Create and Export the Model
// ------------------------------------------
// The model name 'Watchlist' will become the
// "watchlists" collection in MongoDB.

module.exports = mongoose.model('Watchlist', watchlistSchema);
