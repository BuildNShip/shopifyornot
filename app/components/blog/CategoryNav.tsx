import Link from "next/link";
import { blogPath } from "../../lib/blog-seo";
import { blogCategoryPath, type BlogCategoryGroup } from "../../lib/blog-categories";
import styles from "../../blogs/page.module.css";

/** Category chips: one scrollable row on phones, wrapped on wider screens. */
export default function CategoryNav({ groups, current }: { groups: BlogCategoryGroup[]; current?: string }) {
    return (
        <nav className={styles.categories} aria-label="Blog categories">
            <ul>
                <li>
                    <Link href={blogPath} aria-current={current ? undefined : "page"}>All posts</Link>
                </li>
                {groups.map(({ id, title, posts }) => (
                    <li key={id}>
                        <Link href={blogCategoryPath(id)} aria-current={current === id ? "page" : undefined}>
                            {title} <span className={styles.count}>{posts.length}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
