"use client";

import { useParsed } from "@refinedev/core";
import { Layout } from "antd";
import { PostList, PostCreate, PostEdit } from "../posts";
import { CategoryList, CategoryCreate, CategoryEdit } from "../categories";

function RefineContent() {
  const { resource, action, id } = useParsed();

  if (resource?.name === "posts") {
    if (action === "create") return <PostCreate />;
    if (action === "edit" && id) return <PostEdit />;
    return <PostList />;
  }
  if (resource?.name === "categories") {
    if (action === "create") return <CategoryCreate />;
    if (action === "edit" && id) return <CategoryEdit />;
    return <CategoryList />;
  }

  return (
    <Layout>
      <Layout.Content style={{ padding: 24 }}>
        <h2>Dashboard</h2>
        <p>
          Welcome to the admin. Use the sidebar to manage posts and categories.
        </p>
      </Layout.Content>
    </Layout>
  );
}

export default function RefinePage() {
  return <RefineContent />;
}
