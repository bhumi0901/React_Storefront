import { IconButton, Badge } from "@chakra-ui/react";
import { LuShoppingCart } from "react-icons/lu";
import { useCart } from "../context/CartContext";

interface CartProps {
  onClick: () => void;
}

const Cart = ({ onClick }: CartProps) => {
  const { totalItems } = useCart();

  return (
    <IconButton aria-label="cart" position="relative" onClick={onClick}>
      <LuShoppingCart />
      {totalItems > 0 && (
        <Badge
          position="absolute"
          top="-1"
          right="-1"
          bg="red.500"
          color="white"
          borderRadius="full"
          px="2"
          fontSize="0.7em"
        >
          {totalItems}
        </Badge>
      )}
    </IconButton>
  );
};

export default Cart;
