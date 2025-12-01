// src/components/BlogList.jsx
import React from "react";
import { Row, Col } from "react-bootstrap";
import BlogPostCard from "./BlogPostCard";

function BlogList({ posts }) {
  return (
    <Row className="g-4">
      {posts.map((post) => (
        <Col key={post.id} xs={12} lg={6}>
          <BlogPostCard post={post} />
        </Col>
      ))}
    </Row>
  );
}

export default BlogList;
