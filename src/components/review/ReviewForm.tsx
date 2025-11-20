import { useState } from 'react';
import type { FormEvent } from 'react';
import { StarRating, Button } from '../common';

interface ReviewFormProps {
  onSubmit: (rating: number, comment: string) => Promise<void>;
  initialRating?: number;
  initialComment?: string;
  submitButtonText?: string;
  onCancel?: () => void;
}

const ReviewForm = ({
  onSubmit,
  initialRating = 0,
  initialComment = '',
  submitButtonText = 'Submit Review',
  onCancel,
}: ReviewFormProps) => {
  const [rating, setRating] = useState(initialRating);
  const [comment, setComment] = useState(initialComment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (rating === 0) {
      setError('Please select a rating');
      return;
    }

    if (!comment.trim()) {
      setError('Please write a comment');
      return;
    }

    if (comment.trim().length < 10) {
      setError('Comment must be at least 10 characters long');
      return;
    }

    setLoading(true);

    try {
      await onSubmit(rating, comment.trim());
      // Reset form on successful submission (unless editing)
      if (initialRating === 0) {
        setRating(0);
        setComment('');
      }
    } catch (err: any) {
      setError(err.message || 'Failed to submit review');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded p-3">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Rating *
        </label>
        <StarRating
          rating={rating}
          onRatingChange={setRating}
          size="lg"
          readonly={false}
        />
      </div>

      <div>
        <label htmlFor="comment" className="block text-sm font-medium text-gray-700 mb-2">
          Your Review *
        </label>
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
          placeholder="Share your thoughts about this recipe... What did you like? Any tips for others?"
          rows={4}
          required
          disabled={loading}
          minLength={10}
        />
        <p className="text-sm text-gray-500 mt-1">
          Minimum 10 characters ({comment.length} / 10)
        </p>
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={loading || rating === 0}>
          {loading ? 'Submitting...' : submitButtonText}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
};

export default ReviewForm;
