export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://localhost:5000/api" : "/api");

const getToken = () => {
  return localStorage.getItem("booknestToken");
};

const getAuthHeaders = () => {
  const token = getToken();

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

const normalizeBook = (book) => {
  if (!book) return null;

  return {
    ...book,
    id: book._id || book.id,
    cover: book.coverImage || book.cover || "",
    blurb: book.description || book.blurb || "",
    genre: book.genres || book.genre || [],
    year: book.publishedYear || book.year,
    rating: book.averageRating || book.rating || 0,
  };
};

export const api = {
  getBooks: async () => {
    const response = await fetch(`${API_URL}/books`);

    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }

    const books = await response.json();

    return books.map(normalizeBook);
  },

  getBook: async (id) => {
    const response = await fetch(
      `${API_URL}/books/${id}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch book");
    }

    const book = await response.json();

    return normalizeBook(book);
  },

  getLibrary: async () => {
    const token = getToken();

    if (!token) {
      throw new Error("You are not logged in");
    }

    const response = await fetch(
      `${API_URL}/library`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to fetch library";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  addToLibrary: async ({
    bookId,
    status = "tbr",
    currentPage = 0,
    rating = 0,
  }) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    if (!bookId) {
      throw new Error(
        "Book ID is required"
      );
    }

    const response = await fetch(
      `${API_URL}/library`,
      {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          bookId,
          status,
          currentPage,
          rating,
        }),
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to add book to library";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  updateLibraryEntry: async (
    bookId,
    updates
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    if (!bookId) {
      throw new Error(
        "Book ID is required"
      );
    }

    const response = await fetch(
      `${API_URL}/library/${bookId}`,
      {
        method: "PUT",
        headers: getAuthHeaders(),
        body: JSON.stringify(updates),
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to update library entry";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  removeFromLibrary: async (
    bookId
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    if (!bookId) {
      throw new Error(
        "Book ID is required"
      );
    }

    const response = await fetch(
      `${API_URL}/library/${bookId}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to remove book from library";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  getMyReviews: async () => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    const response = await fetch(
      `${API_URL}/reviews/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to fetch reviews";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  getMyReviewForBook: async (
    bookId
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    if (!bookId) {
      throw new Error(
        "Book ID is required"
      );
    }

    const response = await fetch(
      `${API_URL}/reviews/book/${bookId}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to fetch review";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  getBookReviews: async (
    bookId
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    if (!bookId) {
      throw new Error(
        "Book ID is required"
      );
    }

    const response = await fetch(
      `${API_URL}/reviews/book/${bookId}/all`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to fetch book reviews";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  saveReview: async ({
    bookId,
    rating,
    text,
  }) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    if (!bookId) {
      throw new Error(
        "Book ID is required"
      );
    }

    const response = await fetch(
      `${API_URL}/reviews`,
      {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          bookId,
          rating,
          text,
        }),
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to save review";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  likeReview: async (
    reviewId
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    const response = await fetch(
      `${API_URL}/reviews/${reviewId}/like`,
      {
        method: "POST",
        headers: getAuthHeaders(),
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to like review";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  unlikeReview: async (
    reviewId
  ) => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    const response = await fetch(
      `${API_URL}/reviews/${reviewId}/like`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to unlike review";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },

  getNotifications: async () => {
    const token = getToken();

    if (!token) {
      throw new Error(
        "You are not logged in"
      );
    }

    const response = await fetch(
      `${API_URL}/notifications`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      let errorMessage =
        "Failed to fetch notifications";

      try {
        const error =
          await response.json();

        if (error.message) {
          errorMessage =
            error.message;
        }
      } catch {
      }

      throw new Error(errorMessage);
    }

    return response.json();
  },
};