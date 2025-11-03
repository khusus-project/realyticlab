import React from "react";
import { Button, Card } from "react-bootstrap";

export default function Post({data}) {
  return (
    <Card>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Card.Title>{data?.title?.rendered}</Card.Title>
        <Card.Text>
          <div dangerouslySetInnerHTML={{__html: data?.excerpt?.rendered}} />
        </Card.Text>
        <Button variant="primary">Go somewhere</Button>
      </Card.Body>
    </Card>
  );
}
