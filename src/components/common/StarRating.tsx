import { useState } from 'react';

interface StarRatingProps {
  rating: number;
  onRatingChange?: (rating: number) => void;
  size?: 'sm' | 'md' | 'lg';
  readonly?: boolean;
  showCount?: boolean;
  count?: number;
}

const StarRating = ({
  rating,
  onRatingChange,
  size = 'md',
  readonly = false,
  showCount = false,
  count = 0,
}: StarRatingProps) => {
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleClick = (value: number) => {
    if (!readonly && onRatingChange) {
      onRatingChange(value);
    }
  };

  const handleMouseEnter = (value: number) => {
    if (!readonly) {
      setHoveredRating(value);
    }
  };

  const handleMouseLeave = () => {
    if (!readonly) {
      setHoveredRating(null);
    }
  };

  const displayRating = hoveredRating !== null ? hoveredRating : rating;

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((value) => {
          const isFilled = value <= displayRating;
          const isPartiallyFilled =
            value > Math.floor(displayRating) &&
            value <= Math.ceil(displayRating) &&
            displayRating % 1 !== 0;

          return (
            <button
              key={value}
              type="button"
              onClick={() => handleClick(value)}
              onMouseEnter={() => handleMouseEnter(value)}
              onMouseLeave={handleMouseLeave}
              disabled={readonly}
              className={`
                ${sizeClasses[size]}
                transition-all
                ${!readonly ? 'cursor-pointer hover:scale-110' : 'cursor-default'}
                ${readonly ? 'pointer-events-none' : ''}
              `}
              aria-label={`Rate ${value} stars`}
            >
              {isPartiallyFilled ? (
                <svg
                  className={`${sizeClasses[size]}`}
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <defs>
                    <linearGradient id={`half-${value}`}>
                      <stop
                        offset={`${(displayRating % 1) * 100}%`}
                        stopColor="#f59e0b"
                      />
                      <stop
                        offset={`${(displayRating % 1) * 100}%`}
                        stopColor="#d1d5db"
                      />
                    </linearGradient>
                  </defs>
                  <path
                    fill={`url(#half-${value})`}
                    stroke="#d1d5db"
                    strokeWidth="1"
                    d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  />
                </svg>
              ) : (
                <svg
                  className={`${sizeClasses[size]}`}
                  fill={isFilled ? '#f59e0b' : '#d1d5db'}
                  viewBox="0 0 24 24"
                  stroke={isFilled ? '#f59e0b' : '#d1d5db'}
                  strokeWidth="1"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {showCount && (
        <span className="text-sm text-gray-600 ml-1">
          ({count})
        </span>
      )}

      {!readonly && hoveredRating !== null && (
        <span className="text-sm text-gray-600 ml-2">
          {hoveredRating} {hoveredRating === 1 ? 'star' : 'stars'}
        </span>
      )}
    </div>
  );
};

export default StarRating;
