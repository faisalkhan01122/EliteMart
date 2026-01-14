import { useEffect, useState } from "react";

const messages = [
  {
    text: "Try EliteMart for free",
    linkText: "Open store right now",
    link: "#",
  },
  {
    text: "Save 20–50% Sitewide!!!",
    linkText: "Click and copy code",
    link: "#",
  },
  {
    text: "Save 10–20% Sitewide!!!",
    linkText: "Click and copy code",
    link: "#",
  },
];

export default function TopHeader() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-primary text-muted md:text-base text-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-2">
          {/* Left Section */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-secondary">📍</span>
              <span>23/A Mark Street Road, New York City</span>
            </div>

            <div className="hidden sm:flex items-center gap-2">
              <span className="text-secondary">✉️</span>
              <a href="mailto:info@elitemart.com" className="hover:underline">
                info@elitemart.com
              </a>
            </div>
          </div>

          {/* Right Section (Slider) */}
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                setIndex((index - 1 + messages.length) % messages.length)
              }
              className="px-2 hover:text-secondary"
            >
              ‹
            </button>

            <p className="text-center">
              {messages[index].text}{" "}
              <a
                href={messages[index].link}
                className="text-secondary font-semibold hover:underline ml-1"
              >
                {messages[index].linkText}
              </a>
            </p>

            <button
              onClick={() => setIndex((index + 1) % messages.length)}
              className="px-2 hover:text-secondary"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
