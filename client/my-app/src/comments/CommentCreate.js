import React, { cache } from "react";
import axios from "axios";
import { useState } from "react";

const CommentCreate = ({ postId }) => {
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    //event.preventDefault();
    setError("");
    if (!content) {
      setError("Content is required");
      return;
    }
    try {
      await axios.post(`http://posts.com/posts/${postId}/comments`, {
        content,
      });
    } catch (error) {
      console.error("Error creating comment:", error);
    }

    setContent("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>New Comment!</label>
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        {error && <div className="alert alert-danger">{error}</div>}
        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default CommentCreate;
