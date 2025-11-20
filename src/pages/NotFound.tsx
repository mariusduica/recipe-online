import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <div className="max-w-2xl mx-auto">
        {/* 404 Illustration */}
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-orange-500 mb-4">404</h1>
          <div className="text-6xl mb-4">🍳</div>
        </div>

        {/* Error Message */}
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          Oops! Looks like this recipe got burned. The page you're looking for
          doesn't exist or has been moved.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Button size="large" onClick={() => navigate('/')}>
            Go to Home
          </Button>
          <Button
            variant="outline"
            size="large"
            onClick={() => navigate('/recipes')}
          >
            Browse Recipes
          </Button>
        </div>

        {/* Helpful Links */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500 mb-4">
            Here are some helpful links instead:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <button
              onClick={() => navigate('/')}
              className="text-orange-500 hover:text-orange-600"
            >
              Home
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => navigate('/recipes')}
              className="text-orange-500 hover:text-orange-600"
            >
              All Recipes
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => navigate('/about')}
              className="text-orange-500 hover:text-orange-600"
            >
              About Us
            </button>
            <span className="text-gray-300">•</span>
            <button
              onClick={() => navigate('/contact')}
              className="text-orange-500 hover:text-orange-600"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
