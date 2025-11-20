import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
}

const Card = ({
  children,
  className = '',
  hoverable = false,
  onClick,
}: CardProps) => {
  const baseStyles =
    'bg-white rounded-lg shadow-md overflow-hidden transition-shadow';
  const hoverStyles = hoverable
    ? 'hover:shadow-xl cursor-pointer transform hover:-translate-y-1 transition-transform'
    : '';
  const clickableStyles = onClick ? 'cursor-pointer' : '';

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${clickableStyles} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

// Sub-components for better organization
const CardImage = ({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) => {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
};

const CardContent = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`p-4 ${className}`}>{children}</div>;
};

const CardHeader = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <div className={`px-4 pt-4 ${className}`}>{children}</div>;
};

const CardFooter = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div className={`px-4 pb-4 border-t border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

const CardTitle = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <h3 className={`text-xl font-bold text-gray-800 ${className}`}>
      {children}
    </h3>
  );
};

const CardDescription = ({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) => {
  return <p className={`text-gray-600 ${className}`}>{children}</p>;
};

// Attach sub-components to Card
Card.Image = CardImage;
Card.Content = CardContent;
Card.Header = CardHeader;
Card.Footer = CardFooter;
Card.Title = CardTitle;
Card.Description = CardDescription;

export default Card;
