import { getPosts } from "@/lib/api";

export default async function Blog() {
    const posts = await getPosts();

    return (
        <div className="container mx-auto py-16">
            {posts.slice(0, 5).map((post: any) => (
                <div key={post.id}>
                    <p>{post.title}</p>
                </div>
            ))}
        </div>
    )
}