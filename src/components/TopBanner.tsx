import { FaRegUser, FaShoppingBag } from 'react-icons/fa'; // For bag and user icons (assuming you have react-icons installed)
import './Header.css'; // We'll create this CSS file

const TopBanner = () => {
  return (
    <header className="next-header">
      <div className="header-top">
        <div className="header-icons">
          <FaRegUser className="icon" />
          <span className="icon-text">0</span>
        </div>
        <div className="header-logo">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9PFq6aypx3yt3Su0_Aeep4qBXi3SRYZIkEg&s" alt="NEXT" className="logo" /> {/* Replace with your logo path */}
        </div>
        <div className="header-right">
          <span className="help-text">Help</span>
          <div className="header-icons">
            <FaShoppingBag className="icon" />
            <span className="icon-text">0</span>
          </div>
        </div>
      </div>
      <nav className="header-nav">
        {/* Navigation items can go here if needed, but the image shows a login section */}
      </nav>
    </header>
  );
};

export default TopBanner;