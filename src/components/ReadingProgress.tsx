import { useEffect, useState } from "react";

const ReadingProgress = () => {
  const [completion, setCompletion] = useState(0);

  useEffect(() => {
    const updateScrollCompletion = () => {
      const currentProgress = window.scrollY;
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      if (scrollHeight) {
        setCompletion(
          Number((currentProgress / scrollHeight).toFixed(2)) * 100,
        );
      }
    };

    window.addEventListener("scroll", updateScrollCompletion, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollCompletion);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-full h-px z-[50] bg-transparent"
      id="reading-progress-container"
    >
      <div
        id="reading-progress-bar"
        className="h-full shadow-[0_0_10px_rgba(59,130,246,0.4)]"
        style={{ width: `${completion}%` }}
      />
    </div>
  );
};

export default ReadingProgress;
