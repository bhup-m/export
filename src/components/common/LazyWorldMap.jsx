import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

const WorldMap = lazy(() => import("./WorldMap"));

function MapLoading() {
  return (
    <div
      className="flex w-full items-center justify-center"
      style={{
        aspectRatio: "2 / 1",
        minHeight: "220px",
      }}
      role="status"
      aria-live="polite"
    >
      <div
        className="h-8 w-8 rounded-full border-2 border-[#C5A052]/25 border-t-[#C5A052] motion-safe:animate-spin"
        aria-hidden="true"
      />

      <span className="sr-only">
        Loading global markets map
      </span>
    </div>
  );
}

export default function LazyWorldMap(props) {
  const containerRef = useRef(null);

  const [shouldLoad, setShouldLoad] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    if (shouldLoad) return;

    const element = containerRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: "300px 0px",
        threshold: 0,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [shouldLoad]);

  return (
    <div ref={containerRef} className="w-full">
      {shouldLoad ? (
        <Suspense fallback={<MapLoading />}>
          <WorldMap {...props} />
        </Suspense>
      ) : (
        <div
          aria-hidden="true"
          style={{
            aspectRatio: "2 / 1",
            minHeight: "220px",
          }}
        />
      )}
    </div>
  );
}