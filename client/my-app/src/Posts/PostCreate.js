import React, { useState } from "react";
import axios from "axios";

function PostCreate() {
  const [title, setTitle] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    //event.preventDefault();
    setError("");
    if (!title) {
      setError("Title is required");
      return;
    }
    try {
      await axios.post("http://posts.com/posts/create", { title });
    } catch (error) {
      console.error("Error creating post:", error);
    }

    setTitle("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {error && <div className="alert alert-danger">{error}</div>}
        </div>
        <button className="btn btn-primary">Create Post</button>
      </form>
    </div>
  );
}

export default PostCreate;
