import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HIDE_ON = ["/contact", "/estimate"];

const MobileCTA = () => {
  const { pathname } = useLocation();
  if (HIDE_ON.includes(pathname)) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <Link
        to="/contact"
        className="flex items-center justify-center gap-3 bg-primary hover:bg-primary-container text-on-primary py-4 font-headline font-bold uppercase tracking-[0.2em] text-xs w-full transition-colors duration-200"
      >
        Get a Free Quote
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};

export default MobileCTA;
