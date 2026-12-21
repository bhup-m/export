
import { useEffect } from "react";

const DEFAULT_ERROR_TITLE =
  "404 - Page Not Found | Sharanga Global Exports";


/**
 * Applies temporary metadata to an error page.
 *
 * Restores the previous document metadata
 * when the error page is unmounted.
 */

export default function useNotFoundMetadata(
  title = DEFAULT_ERROR_TITLE
) {
  useEffect(() => {

    /* Preserve Existing Page Title */

    const previousTitle = document.title;

    document.title = title;


    /* Preserve Existing Robots Metadata */

    let robotsMeta = document.head.querySelector(
      'meta[name="robots"]'
    );

    const hadRobotsMeta = Boolean(robotsMeta);

    const previousRobotsContent =
      robotsMeta?.getAttribute("content") ?? null;


    /* Create Robots Metadata If Required */

    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");

      robotsMeta.setAttribute("name", "robots");

      document.head.appendChild(robotsMeta);
    }


    /* Prevent Error Page Indexing */

    robotsMeta.setAttribute(
      "content",
      "noindex, follow"
    );


    /* Restore Metadata When Leaving Error Page */

    return () => {

      if (document.title === title) {
        document.title = previousTitle;
      }

      if (
        robotsMeta.getAttribute("content") !==
        "noindex, follow"
      ) {
        return;
      }

      if (hadRobotsMeta) {

        if (previousRobotsContent === null) {
          robotsMeta.removeAttribute("content");
        } else {
          robotsMeta.setAttribute(
            "content",
            previousRobotsContent
          );
        }

      } else {
        robotsMeta.remove();
      }
    };

  }, [title]);
}

