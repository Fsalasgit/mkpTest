// src/pages/Blog.jsx
import React, { useState } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";
import blogPosts from "../data/blogPosts";
import BlogList from "../components/BlogList";
import "../styles/blog.css";

function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("todas");

  const categories = [
    "todas",
    ...new Set(blogPosts.map((p) => p.category).filter(Boolean)),
  ];

  const filteredPosts = blogPosts.filter((post) => {
    const matchCategory = category === "todas" || post.category === category;
    const matchText =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchText;
  });

  return (
    <section className="section" id="blog">
      <Container>
        <header className="section-header">
          <h2>Blog & Video Tips</h2>
          <p>
            Subí tus videos con transcripción, recomendá productos y dejá todo
            documentado para que tus clientas puedan volver a ver cada paso.
          </p>
        </header>

        <Row className="gy-3 mb-4">
          <Col xs={12} md={6}>
            <Form.Control
              type="text"
              size="lg"
              placeholder="Buscar por tema, producto o palabra clave..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="rounded-pill"
            />
          </Col>
          <Col xs={12} md={3}>
            <Form.Select
              size="lg"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-pill"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat === "todas" ? "Todas las categorías" : cat}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        <BlogList posts={filteredPosts} />
      </Container>
    </section>
  );
}

export default Blog;
