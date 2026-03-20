import React from "react";
import {
  DialogRoot,
  DialogContent,
  DialogHeader,
  DialogBody,
  DialogFooter,
  DialogTitle,
  DialogCloseTrigger,
  Button,
  Text,
  Image,
  Box,
  Flex,
  IconButton,
} from "@chakra-ui/react";
import { useCart } from "../context/CartContext";
import { LuTrash, LuPlus, LuMinus } from "react-icons/lu";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose }) => {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
    totalPrice,
  } = useCart();

  return (
    <Box
      position="fixed"
      top="0"
      left="0"
      right="0"
      bottom="0"
      bg="rgba(0, 0, 0, 0.5)"
      zIndex="9999"
      display={isOpen ? "flex" : "none"}
      alignItems="center"
      justifyContent="center"
    >
      <DialogRoot open={isOpen} onOpenChange={onClose}>
        <DialogContent maxW="90vw" mx={4}>
          <DialogHeader>
            <DialogTitle>Shopping Cart</DialogTitle>
          </DialogHeader>
          <DialogCloseTrigger />
          <DialogBody maxH="60vh" overflowY="auto">
            {cart.length === 0 ? (
              <Text>Your cart is empty.</Text>
            ) : (
              <>
                {cart.map((item) => (
                  <Flex
                    key={item.id}
                    align="end"
                    mb={4}
                    p={2}
                    borderWidth="1px"
                    borderRadius="md"
                  >
                    <Image
                      src={item.image}
                      boxSize="50px"
                      objectFit="cover"
                      mr={4}
                    />
                    <Box flex="1">
                      <Text fontWeight="bold">{item.title}</Text>
                      <Flex align="center" mt={1} justify="space-between">
                        <Flex align="center">
                          <IconButton
                            aria-label="Decrease quantity"
                            size="sm"
                            onClick={() => decreaseQuantity(item.id)}
                            disabled={item.quantity <= 1}
                          >
                            <LuMinus />
                          </IconButton>
                          <Text mx={2}>Qty: {item.quantity}</Text>
                          <IconButton
                            aria-label="Increase quantity"
                            size="sm"
                            onClick={() => increaseQuantity(item.id)}
                          >
                            <LuPlus />
                          </IconButton>
                        </Flex>
                        <Text fontWeight="semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </Text>
                      </Flex>
                    </Box>
                    <IconButton
                      aria-label="Remove item"
                      onClick={() => removeFromCart(item.id)}
                      colorScheme="red"
                      size="sm"
                      ml={3}
                    >
                      <LuTrash />
                    </IconButton>
                  </Flex>
                ))}
                <Text fontSize="lg" fontWeight="bold" mt={4}>
                  Total: ${totalPrice.toFixed(2)}
                </Text>
              </>
            )}
          </DialogBody>
          <DialogFooter>
            {cart.length > 0 && (
              <>
                <Button colorScheme="red" mr={3} onClick={clearCart}>
                  Clear Cart
                </Button>
                <Button colorScheme="blue">Checkout</Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </DialogRoot>
    </Box>
  );
};

export default CartModal;
