import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Image,
  Text,
  Badge,
  Flex,
  Heading,
} from "@chakra-ui/react";
import { useCart } from "../context/CartContext";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const ProductDetail = () => {
  const { product_id } = useParams<{ product_id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (product_id) {
      fetch(`https://fakestoreapi.com/products/${product_id}`)
        .then((res) => res.json())
        .then((data) => {
          setProduct(data);
          setLoading(false);
        });
    }
  }, [product_id]);

  if (loading) return <Text>Loading...</Text>;
  if (!product) return <Text>Product not found</Text>;

  return (
    <Box p={4}>
      <Button onClick={() => navigate("/")} mb={4}>
        &lt; Back
      </Button>
      <Flex direction={{ base: "column", md: "row" }} gap={6}>
        <Image
          src={product.image}
          h="300px"
          w={{ base: "100%", md: "300px" }}
          objectFit="contain"
        />
        <Box>
          <Heading size="lg" mb={2}>
            {product.title}
          </Heading>
          <Badge mb={2}>{product.category}</Badge>
          <Text fontSize="2xl" fontWeight="bold" mb={4}>
            ${product.price}
          </Text>
          <Text mb={4}>{product.description}</Text>
          <Button colorScheme="blue" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default ProductDetail;
