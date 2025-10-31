import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';
import Input from './input';

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    {
      label: 'Home',
      path: '/',
      icon: 'Home',
      tooltip: 'Discover trending educational videos'
    },
    {
      label: 'Explore',
      path: '/explore',
      icon: 'Search',
      tooltip: 'Browse by subject and category'
    },
    {
      label: 'Upload',
      path: '/video-upload',
      icon: 'Upload',
      tooltip: 'Share your educational content'
    },
    {
      label: 'Profile',
      path: '/profile',
      icon: 'User',
      tooltip: 'Manage your account and videos'
    }
  ];

  const isActiveRoute = (path) => {
    if (path === '/') {
      return location?.pathname === '/';
    }
    return location?.pathname?.startsWith(path);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    if (searchQuery?.trim()) {
      navigate(`/explore?q=${encodeURIComponent(searchQuery?.trim())}`);
      setIsSearchExpanded(false);
      setSearchQuery('');
    }
  };

  const handleSearchToggle = () => {
    setIsSearchExpanded(!isSearchExpanded);
    if (isSearchExpanded) {
      setSearchQuery('');
    }
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
        setIsSearchExpanded(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-border shadow-card">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={() => handleNavigation('/')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-200"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Play" size={20} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-primary">College</h1>
                <p className="text-xs text-muted-foreground -mt-1">YouTube</p>
              </div>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`nav-item ${
                  isActiveRoute(item?.path) ? 'nav-item-active' : 'nav-item-inactive'
                }`}
                title={item?.tooltip}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </button>
            ))}
          </nav>

          {/* Desktop Search & Actions */}
          <div className="hidden md:flex items-center gap-3">
            {isSearchExpanded ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                <div className="relative">
                  <Input
                    type="search"
                    placeholder="Search educational content..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e?.target?.value)}
                    className="w-64 pr-10"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded"
                  >
                    <Icon name="Search" size={16} />
                  </button>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleSearchToggle}
                >
                  <Icon name="X" size={18} />
                </Button>
              </form>
            ) : (
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSearchToggle}
                title="Search content"
              >
                <Icon name="Search" size={18} />
              </Button>
            )}

            <Button
              variant="ghost"
              size="icon"
              title="Notifications"
            >
              <Icon name="Bell" size={18} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              title="Account menu"
            >
              <Icon name="User" size={18} />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSearchToggle}
              title="Search"
            >
              <Icon name="Search" size={18} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              title="Menu"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={18} />
            </Button>
          </div>
        </div>

        {/* Mobile Search */}
        {isSearchExpanded && (
          <div className="md:hidden border-t border-border bg-surface p-4">
            <form onSubmit={handleSearchSubmit}>
              <Input
                type="search"
                placeholder="Search educational content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e?.target?.value)}
                autoFocus
              />
            </form>
          </div>
        )}
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="fixed top-16 left-0 right-0 bg-surface border-b border-border shadow-modal">
            <nav className="p-4 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors duration-200 ${
                    isActiveRoute(item?.path)
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <div>
                    <div className="font-medium">{item?.label}</div>
                    <div className="text-sm opacity-70">{item?.tooltip}</div>
                  </div>
                </button>
              ))}
            </nav>
            <div className="border-t border-border p-4 space-y-2">
              <button className="w-full flex items-center gap-3 p-3 rounded-lg text-left hover:bg-muted transition-colors duration-200">
                <Icon name="Bell" size={20} />
                <span>Notifications</span>
              </button>
              <button className="w-full flex items-center gap-3 p-3 rounded-lg text-left hover:bg-muted transition-colors duration-200">
                <Icon name="User" size={20} />
                <span>Account</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Bottom Navigation for Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-surface border-t border-border">
        <nav className="flex items-center justify-around py-2">
          {navigationItems?.map((item) => (
            <button
              key={item?.path}
              onClick={() => handleNavigation(item?.path)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors duration-200 ${
                isActiveRoute(item?.path)
                  ? 'text-primary' :'text-muted-foreground'
              }`}
            >
              <Icon name={item?.icon} size={20} />
              <span className="text-xs font-medium">{item?.label}</span>
            </button>
          ))}
        </nav>
      </div>
      {/* Content Spacer */}
      <div className="h-16" />
      <div className="h-16 md:hidden" />
    </>
  );
};

export default Header;