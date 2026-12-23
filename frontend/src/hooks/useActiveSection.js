import { useEffect, useState } from "react";

export function useActiveSection(sectionHrefs, initialHref = "") {
  const [active, setActive] = useState(initialHref);

  useEffect(() => {
    const sections = sectionHrefs
      .map((href) => document.querySelector(href))
      .filter(Boolean);

    if (sections.length === 0) return;

    const firstHref = `#${sections[0].id}`;
    const lastHref = `#${sections[sections.length - 1].id}`;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    const handleEdgeScroll = () => {
      if (window.scrollY < 40) {
        setActive(firstHref);
        return;
      }

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (reachedBottom) {
        setActive(lastHref);
      }
    };

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleEdgeScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleEdgeScroll);
    };
  }, [sectionHrefs]);

  return [active, setActive];
}
