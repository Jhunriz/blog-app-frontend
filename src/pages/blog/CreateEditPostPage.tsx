import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const CreateEditPostPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        alert(`Post ${id ? "updated" : "created"} successfully!`);
        navigate("/myposts");
    };

    return (
        <div>
            <h2>{id ? "Edit Post" : "Create New Post"}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Title</label>
                    <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Content</label>
                    <textarea
                        className="form-control"
                        rows={5}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        required
                    ></textarea>
                </div>
                <button className="btn btn-success">{id ? "Update" : "Create"}</button>
            </form>
        </div>
    );
};

export default CreateEditPostPage;
