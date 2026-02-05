import { MapPin } from "lucide-react";

interface NavbarProps {
  onHomeClick: () => void;
  onCartClick: () => void;
  location: string;
  cartCount?: number;
}

export const Navbar = ({ onHomeClick, onCartClick, location, cartCount = 0 }: NavbarProps) => {
  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div onClick={onHomeClick} className="flex items-center cursor-pointer">
            <div className="w-8 h-8 bg-[#D70F64] rounded-lg flex items-center justify-center mr-2">
              <span className="text-white font-bold">p</span>
            </div>
            <span className="text-xl font-bold text-[#D70F64]">foodpanda</span>
          </div>
          
          {/* Location (Desktop) */}
          <div className="hidden md:flex items-center text-gray-600">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm font-medium">{location}</span>
          </div>

          {/* Cart Button */}
          <button 
            onClick={onCartClick}
            className="p-2 rounded-full hover:bg-gray-100 relative transition-colors"
          >
            <svg 
              className="w-6 h-6 text-gray-700" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" 
              />
            </svg>
            
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#D70F64] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;