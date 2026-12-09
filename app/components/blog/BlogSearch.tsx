"use client";

import { useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import styles from "../../blogs/page.module.css";

type Entry = { u: string; t: string; d: string; c: string; k: string };

const MAX_RESULTS = 12;

function score(entry: Entry, terms: string[]) {
    const title = entry.t.toLowerCase();
    const rest = `${entry.d} ${entry.c} ${entry.k}`.toLowerCase();
    let total = 0;
    for (const term of terms) {
        if (title.includes(term)) total += 3;
        else if (rest.includes(term)) total += 1;
        else return 0; // every word must match somewhere
    }
    return total;
}

export default function BlogSearch() {
    const [query, setQuery] = useState("");
    const [index, setIndex] = useState<Entry[] | null>(null);
    const [failed, setFailed] = useState(false);
    const loading = useRef(false);
    const inputId = useId();
    const resultsId = useId();

    function loadIndex() {
        if (index || loading.current) return;
        loading.current = true;
        fetch("/blog-search.json")
            .then((response) => response.json())
            .then((data: Entry[]) => setIndex(data))
            .catch(() => setFailed(true))
            .finally(() => { loading.current = false; });
    }

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const results = useMemo(() => {
        if (!index || terms.length === 0) return [];
        return index
            .map((entry) => ({ entry, score: score(entry, terms) }))
            .filter(({ score }) => score > 0)
            .sort((a, b) => b.score - a.score)
            .map(({ entry }) => entry);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [index, query]);

    const searching = terms.length > 0;

    return (
        <div className={styles.search} role="search">
            <label htmlFor={inputId} className={styles.srOnly}>Search the blog</label>
            <div className={styles.searchBox}>
                <Search aria-hidden="true" size={18} />
                <input
                    id={inputId}
                    type="search"
                    placeholder="Search 280+ guides"
                    value={query}
                    onFocus={loadIndex}
                    onChange={(event) => { loadIndex(); setQuery(event.target.value); }}
                    aria-controls={resultsId}
                    autoComplete="off"
                />
            </div>
            <div id={resultsId} aria-live="polite">
                {searching && (
                    <div className={styles.searchResults}>
                        {failed && <p>Search couldn’t load. Browse the categories below instead.</p>}
                        {!failed && !index && <p>Loading…</p>}
                        {index && results.length === 0 && <p>No guides match “{query.trim()}”. Try a shorter word.</p>}
                        {results.length > 0 && (
                            <>
                                <p>
                                    {results.length} {results.length === 1 ? "guide" : "guides"} found
                                    {results.length > MAX_RESULTS && `, showing the top ${MAX_RESULTS}`}
                                </p>
                                <ul>
                                    {results.slice(0, MAX_RESULTS).map((entry) => (
                                        <li key={entry.u}>
                                            <Link href={entry.u}>
                                                <span className={styles.resultTitle}>{entry.t}</span>
                                                <span className={styles.resultCategory}>{entry.c}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
