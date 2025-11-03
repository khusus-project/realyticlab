import React from "react";
import Post from "./components/Post";

export default function Posts({ data, loading }) {
  if (loading) return <>Loading...</>;
  
  return (
    <>
      {data?.map((post) => (
        <Post key={post.id} data={post} />
      ))}
    </>
  );
}
