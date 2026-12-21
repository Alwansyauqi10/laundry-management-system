import { useState } from "react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import useCurrentUser from "@/hooks/auth/useCurrentUser";
import useLogout from "@/hooks/auth/useLogout";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: user, isLoading } = useCurrentUser();
  const logout = useLogout();

  return (
    <div className="sticky left-0 top-0 z-50 w-full border-b border-gray-100 bg-white text-[#102B55] shadow-sm">
      <div className="mx-auto w-full px-4 py-3 md:container md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsMenuOpen(false)}
            className="flex items-center"
          >
            <img
              src="/laundrix.png"
              alt="Laundrix"
              className="h-11 w-auto object-contain md:h-14"
            />
            <span className="text-xl font-extrabold text-[#102B55] md:text-2xl">
              Laundrix
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 text-sm font-semibold md:flex">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/services" className="hover:text-blue-600">
              Services
            </Link>
            <Link to="/how-it-works" className="hover:text-blue-600">
              How It Works
            </Link>
            <Link to="/faq" className="hover:text-blue-600">
              FAQ
            </Link>
          </div>

          {/* Desktop Authentication */}
          <div className="hidden items-center gap-3 md:flex">
            {!isLoading && !user && (
              <>
                <Button
                  asChild
                  variant="outline"
                  className="border-gray-300 bg-white px-5 text-[#102B55] hover:bg-blue-50"
                >
                  <Link to="/login">Log In</Link>
                </Button>

                <Button
                  asChild
                  className="bg-[#1557C0] px-5 text-white hover:bg-[#1049A5]"
                >
                  <Link to="/register">Sign Up</Link>
                </Button>
              </>
            )}

            {user && (
              <>
                <Link
                  to="/profile"
                  title="My Profile"
                  className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-[#1557C0] hover:ring-2 hover:ring-blue-300"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user.name.charAt(0).toUpperCase()
                  )}
                </Link>

                <Button
                  variant="outline"
                  disabled={logout.isPending}
                  onClick={() => logout.mutate()}
                  className="border-gray-300 text-[#102B55] hover:bg-blue-50"
                >
                  {logout.isPending ? "Logging out..." : "Log Out"}
                </Button>
              </>
            )}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-[#102B55] hover:bg-blue-50 md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="border-t border-gray-100 pb-4 pt-4 md:hidden">
            <div className="flex flex-col gap-1 font-semibold">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-4 py-3 hover:bg-blue-50"
              >
                Home
              </Link>

              <Link
                to="/services"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-4 py-3 hover:bg-blue-50"
              >
                Services
              </Link>

              <Link
                to="/how-it-works"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-4 py-3 hover:bg-blue-50"
              >
                How It Works
              </Link>

              <Link
                to="/faq"
                onClick={() => setIsMenuOpen(false)}
                className="rounded-lg px-4 py-3 hover:bg-blue-50"
              >
                FAQ
              </Link>
            </div>

            {/* Mobile Authentication */}
            {!isLoading && !user && (
              <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4">
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-gray-300 text-[#102B55]"
                >
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    Log In
                  </Link>
                </Button>

                <Button
                  asChild
                  className="w-full bg-[#1557C0] text-white hover:bg-[#1049A5]"
                >
                  <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                    Sign Up
                  </Link>
                </Button>
              </div>
            )}

            {user && (
              <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4">
                <Link
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 hover:bg-blue-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-blue-100 font-bold text-[#1557C0]">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt="Profile"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      user.name.charAt(0).toUpperCase()
                    )}
                  </div>
                  My Profile
                </Link>

                <Button
                  variant="outline"
                  disabled={logout.isPending}
                  onClick={() => {
                    logout.mutate();
                    setIsMenuOpen(false);
                  }}
                  className="w-full border-gray-300 text-[#102B55]"
                >
                  {logout.isPending ? "Logging out..." : "Log Out"}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
