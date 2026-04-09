import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const TopProgress = () => {
  const { pathname } = useLocation();
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setWidth(0);
    const t1 = setTimeout(() => setWidth(42), 10);
    const t2 = setTimeout(() => setWidth(78), 180);
    const t3 = setTimeout(() => setWidth(100), 400);
    const t4 = setTimeout(() => { setVisible(false); setWidth(0); }, 680);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [pathname]);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] h-0.75 pointer-events-none">
      <div
        className="h-full bg-primary"
        style={{
          width: `${width}%`,
          transition: width === 0 ? "none" : `width ${width === 100 ? 180 : 380}ms ease-out`,
        }}
      />
    </div>
  );
};

export default TopProgress;
