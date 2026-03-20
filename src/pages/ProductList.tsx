import {
  Box,
  Grid,
  Image,
  Text,
  Button,
  Spinner,
  Center,
  NativeSelect,
  Input,
  Flex,
  Badge,
  InputGroup,
} from "@chakra-ui/react";
// import { SearchIcon } from "@chakra-ui/icons";
import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

interface Product {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
}

const ProductList = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load products");
        setLoading(false);
      });
  }, []);

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (category) {
      result = result.filter((p) => p.category === category);
    }

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, search, category, sort]);

  if (loading)
    return (
      <Center h="60vh">
        <Spinner size="xl" />
      </Center>
    );

  if (error)
    return (
      <Center h="60vh">
        <Text color="red.500">{error}</Text>
      </Center>
    );

  return (
    <Box maxW="1200px" mx="auto" p={4}>
      {/* Search + Filters */}
      <Flex gap={4} wrap="wrap" mb={6}>
        <InputGroup maxW="300px">
          <Input
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </InputGroup>

        {/* Category Filter */}
        <NativeSelect.Root size="sm" width="200px">
          <NativeSelect.Field
            value={category}
            onChange={(e) => setCategory(e.currentTarget.value)}
          >
            <option value="">All Categories</option>

            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </NativeSelect.Field>

          <NativeSelect.Indicator />
        </NativeSelect.Root>

        {/* Sort */}
        <NativeSelect.Root size="sm" width="200px">
          <NativeSelect.Field
            value={sort}
            onChange={(e) => setSort(e.currentTarget.value)}
          >
            <option value="">Sort by Price</option>
            <option value="low-high">Low → High</option>
            <option value="high-low">High → Low</option>
          </NativeSelect.Field>

          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </Flex>

      {/* Product Grid */}
      <Grid templateColumns="repeat(auto-fill, minmax(220px,1fr))" gap={6}>
        {filteredProducts.map((product) => (
          <Flex
            key={product.id}
            borderWidth="1px"
            borderRadius="lg"
            p={4}
            _hover={{ shadow: "md" }}
            direction="column"
            justify="space-between"
            align="flex-start"
            onClick={() => navigate(`/product/${product.id}`)}
            cursor="pointer"
          >
            <Image
              src={product.image}
              h="150px"
              w="100%"
              objectFit="contain"
              mb={3}
            />

            <Text fontSize="sm" lineClamp={2} mb={2}>
              {product.title}
            </Text>

            <Badge mb={2}>{product.category}</Badge>

            <Text fontWeight="bold" mb={3}>
              ${product.price}
            </Text>

            <Button
              colorScheme="blue"
              size="sm"
              w="100%"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product);
              }}
            >
              Add to Cart
            </Button>
          </Flex>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
