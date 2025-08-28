import React, { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

function CommentsList({ comments }) {
  const renderedComments = comments.map((comment) => {
    let content;

    if (comment.status === "approved") {
      content = comment.content;
    }
    if (comment.status === "pending") {
      content = "Comment is pending moderation";
    }
    if (comment.status === "rejected") {
      content = "Comment rejected";
    }
    return <li key={comment.id}>{content}</li>;
  });

  return <ul>{renderedComments}</ul>;
}

export default CommentsList;
