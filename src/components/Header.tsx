import { Flex, Box, Text, useDisclosure } from "@chakra-ui/react";

import Cart from "./Cart";
import CartModal from "./CartModal";

const Header = () => {
  const { open, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Box
        bg="white"
        px={6}
        py={4}
        boxShadow="sm"
        position="sticky"
        top="0"
        zIndex="1000"
      >
        <Flex align="center" justify="space-between" maxW="1200px" mx="auto">
          {/* Logo */}
          <Text
            fontSize="xl"
            fontWeight="bold"
            cursor="pointer"
            //   onClick={() => navigate("/")}
          >
            React Storefront
          </Text>

          {/* Cart Section */}
          <Box position="relative">
            <Cart onClick={onOpen} />
          </Box>
        </Flex>
      </Box>
      <CartModal isOpen={open} onClose={onClose} />
    </>
  );
};

export default Header;
