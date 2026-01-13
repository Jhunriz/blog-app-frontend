import { Link } from "react-router-dom";

const dummyUserPosts = [
    { id: 1, title: "My First Post" },
    { id: 2, title: "Another Post" },
];

const UserPostsPage = () => {
    return (
        <div>
            <h2>My Blog Posts</h2>
            <ul className="list-group">
                {dummyUserPosts.map(post => (
                    <li key={post.id} className="list-group-item d-flex justify-content-between align-items-center">
                        {post.title}
                        <span>
                            <Link to={`/edit/${post.id}`} className="btn btn-sm btn-primary mr-2">Edit</Link>
                            <button className="btn btn-sm btn-danger">Delete</button>
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default UserPostsPage;
