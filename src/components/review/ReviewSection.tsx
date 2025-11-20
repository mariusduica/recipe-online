import { useState, useEffect } from 'react';
import { StarRating, Button, Card } from '../common';
import ReviewForm from './ReviewForm';
import { useAuth } from '../../context/AuthContext';
import type { Review } from '../../types';
import {
  getReviewsByRecipe,
  addReview,
  updateReview,
  deleteReview,
  getAverageRating,
  getUserReview,
} from '../../services/reviewService';

interface ReviewSectionProps {
  recipeId: string;
}

const ReviewSection = ({ recipeId }: ReviewSectionProps) => {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [userReview, setUserReview] = useState<Review | null>(null);
  const [averageRating, setAverageRating] = useState(0);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingReview, setEditingReview] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadReviews();
  }, [recipeId, user]);

  const loadReviews = async () => {
    try {
      setLoading(true);
      setError('');

      const [reviewsData, avgRating] = await Promise.all([
        getReviewsByRecipe(recipeId),
        getAverageRating(recipeId),
      ]);

      setReviews(reviewsData);
      setAverageRating(avgRating);

      // Load user's review if logged in
      if (user) {
        const userReviewData = await getUserReview(recipeId, user.id);
        setUserReview(userReviewData);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load reviews');
      console.error('Error loading reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (rating: number, comment: string) => {
    if (!user) {
      alert('Please login to submit a review');
      return;
    }

    try {
      if (userReview) {
        // Update existing review
        await updateReview(userReview.id, { rating, comment });
      } else {
        // Add new review
        await addReview({
          recipe_id: recipeId,
          rating,
          comment,
        });
      }

      // Reload reviews
      await loadReviews();
      setShowForm(false);
      setEditingReview(false);
    } catch (err: any) {
      throw new Error(err.message || 'Failed to submit review');
    }
  };

  const handleDeleteReview = async () => {
    if (!userReview) return;

    if (!confirm('Are you sure you want to delete your review?')) {
      return;
    }

    try {
      await deleteReview(userReview.id);
      await loadReviews();
      setEditingReview(false);
    } catch (err: any) {
      alert(err.message || 'Failed to delete review');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
          <div className="h-20 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overall Rating Summary */}
      <Card>
        <Card.Content className="text-center py-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            {reviews.length === 0 ? 'No Reviews Yet' : 'Overall Rating'}
          </h3>
          {reviews.length > 0 && (
            <>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="text-4xl font-bold text-gray-800">
                  {averageRating.toFixed(1)}
                </span>
                <StarRating
                  rating={averageRating}
                  size="lg"
                  readonly
                  showCount
                  count={reviews.length}
                />
              </div>
              <p className="text-gray-600 text-sm">
                Based on {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
              </p>
            </>
          )}
        </Card.Content>
      </Card>

      {/* User's Review Section */}
      {user && (
        <Card>
          <Card.Header>
            <Card.Title>
              {userReview ? 'Your Review' : 'Write a Review'}
            </Card.Title>
          </Card.Header>
          <Card.Content>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded p-3 mb-4">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {userReview && !editingReview ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <StarRating rating={userReview.rating} size="md" readonly />
                  <span className="text-sm text-gray-500">
                    {formatDate(userReview.created_at)}
                  </span>
                </div>
                <p className="text-gray-700">{userReview.comment}</p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setEditingReview(true)}
                  >
                    Edit Review
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleDeleteReview}
                    className="text-red-600 hover:text-red-700"
                  >
                    Delete Review
                  </Button>
                </div>
              </div>
            ) : (
              <>
                {!showForm && !editingReview ? (
                  <Button onClick={() => setShowForm(true)}>
                    Write a Review
                  </Button>
                ) : (
                  <ReviewForm
                    onSubmit={handleSubmitReview}
                    initialRating={userReview?.rating || 0}
                    initialComment={userReview?.comment || ''}
                    submitButtonText={userReview ? 'Update Review' : 'Submit Review'}
                    onCancel={() => {
                      setShowForm(false);
                      setEditingReview(false);
                    }}
                  />
                )}
              </>
            )}
          </Card.Content>
        </Card>
      )}

      {/* All Reviews */}
      {reviews.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-800">
            All Reviews ({reviews.length})
          </h3>

          {reviews.map((review) => (
            <Card key={review.id}>
              <Card.Content className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white font-semibold">
                      {review.user?.username?.[0]?.toUpperCase() ||
                       review.user?.email?.[0]?.toUpperCase() ||
                       '?'}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {review.user?.username || 'Anonymous'}
                      </p>
                      <div className="flex items-center gap-2">
                        <StarRating rating={review.rating} size="sm" readonly />
                        <span className="text-sm text-gray-500">
                          {formatDate(review.created_at)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 ml-13">{review.comment}</p>
              </Card.Content>
            </Card>
          ))}
        </div>
      )}

      {!user && (
        <Card>
          <Card.Content className="text-center py-6">
            <p className="text-gray-600 mb-4">
              Please login to write a review
            </p>
            <Button onClick={() => window.location.href = '/login'}>
              Login
            </Button>
          </Card.Content>
        </Card>
      )}
    </div>
  );
};

export default ReviewSection;
