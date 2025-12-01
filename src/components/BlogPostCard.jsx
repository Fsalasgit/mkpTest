// src/components/BlogPostCard.jsx
import React from "react";
import { Card } from "react-bootstrap";
import InstagramEmbed from "./InstagramEmbed";
import "../styles/blog.css";

function BlogPostCard({ post }) {
  return (
    <Card className="blog-card">
      {/* Embed de Instagram */}
      {post.instagramUrl && (
        <div className="blog-embed-wrapper mb-3">
          <InstagramEmbed url={post.instagramUrl} />
        </div>
      )}

      <Card.Body className="blog-card-body">
        <span className="blog-category">{post.category}</span>

        <Card.Title className="blog-title mt-2">
          {post.title}
        </Card.Title>

        <Card.Text className="blog-excerpt">
          {post.excerpt}
        </Card.Text>

        {post.products && post.products.length > 0 && (
          <div className="blog-products mt-2">
            <h4 className="blog-products-title">Productos mencionados</h4>
            <ul className="blog-products-list">
              {post.products.map((product, index) => (
                <li key={index}>
                  <a href={product.link}>{product.name}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="blog-date">
          {new Date(post.date).toLocaleDateString("es-AR")}
        </p>

        <details className="blog-transcript mt-2">
          <summary>Ver transcripción</summary>
          <p>{post.transcript}</p>
        </details>
      </Card.Body>
    </Card>
  );
}

export default BlogPostCard;

