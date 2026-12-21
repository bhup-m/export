
import { Info } from "lucide-react";

import "./LegalSection.css";
import { Link } from "react-router-dom";
/* ========================================
   LEGAL CONTENT BLOCK
======================================== */

function LegalContentBlock({ block }) {
    switch (block.type) {
        case "paragraph":
            return (
                <p className="ls-paragraph">
                    {block.text}
                </p>
            );

        case "heading":
            return (
                <h3 className="ls-subheading">
                    {block.text}
                </h3>
            );

        case "list":
            return (
                <ul className="ls-list">
                    {block.items.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            );

        case "ordered-list":
            return (
                <ol className="ls-ordered-list">
                    {block.items.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ol>
            );

        case "note":
            return (
                <div className="ls-note">
                    <Info
                        size={20}
                        aria-hidden="true"
                    />

                    <div>
                        {block.title && (
                            <strong>{block.title}</strong>
                        )}

                        <p>{block.text}</p>
                    </div>
                </div>
            );


        case "links":
            return (
                <ul className="ls-links">
                    {block.items.map((item, index) => {
                        const isInternal =
                            item.href.startsWith("/") &&
                            !item.href.startsWith("//");

                        return (
                            <li key={index}>
                                {isInternal ? (
                                    <Link to={item.href}>
                                        {item.label}
                                    </Link>
                                ) : (
                                    <a
                                        href={item.href}
                                        target={
                                            item.external
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            item.external
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                    >
                                        {item.label}
                                    </a>
                                )}
                            </li>
                        );
                    })}
                </ul>
            );


        default:
            return null;
    }
}

/* ========================================
   LEGAL SECTION
======================================== */

export default function LegalSection({
    section,
    index,
}) {
    const sectionNumber = String(
        index + 1
    ).padStart(2, "0");

    return (
        <section
            id={section.id}
            className="legal-section"
            aria-labelledby={`${section.id}-title`}
            data-legal-section
        >
            <div className="ls-heading">
                <span className="ls-number">
                    {sectionNumber}
                </span>

                <h2 id={`${section.id}-title`}>
                    {section.title}
                </h2>
            </div>

            <div className="ls-content">
                {section.content.map(
                    (block, blockIndex) => (
                        <LegalContentBlock
                            key={blockIndex}
                            block={block}
                        />
                    )
                )}
            </div>
        </section>
    );
}
