import { useEffect, useState } from "react";
import { Page, Card, Text } from "@shopify/polaris";

export default function ProductViewer() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/product")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });
    console.log(products);
  }, []);

  return (
    <Page title="Available products">
      <Card>
        {products.map((item) => (
          <Text key={item.node.id}>• {item.node.title}</Text>
        ))}
      </Card>
    </Page>
  );
}
