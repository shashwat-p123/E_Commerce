import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
      <Helmet>
        <title>404 - Page Not Found | Stitch Store</title>
      </Helmet>
      
      <h1 className="text-9xl font-heading font-extrabold text-ocean mb-4 drop-shadow-md">
        404
      </h1>
      <h2 className="text-3xl font-heading font-bold text-coral mb-6">
        Oops! You've strayed from your Ohana.
      </h2>
      <p className="text-gray-600 mb-8 max-w-md">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <Link 
        to="/" 
        className="bg-teal hover:bg-teal/90 text-ocean font-bold py-3 px-8 rounded-full shadow-md transition-transform hover:-translate-y-1"
      >
        Return to Home Island
      </Link>
    </div>
  );
};

export default NotFound;
