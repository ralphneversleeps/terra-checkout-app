import {
  reactExtension,
  BlockStack,
  InlineStack,
  Text,
  Divider,
} from "@shopify/ui-extensions-react/checkout";

export default reactExtension("purchase.checkout.block.render", () => (
  <CheckoutAssurance />
));

interface Badge {
  icon: string;
  text: string;
}

const badges: Badge[] = [
  { icon: "🔒", text: "Secure checkout" },
  { icon: "🚚", text: "Free shipping on orders $35+" },
  { icon: "↩️", text: "Easy 30-day returns" },
  { icon: "⭐", text: "500+ happy customers" },
  { icon: "🇦🇺", text: "Australian owned" },
];

function CheckoutAssurance() {
  return (
    <BlockStack spacing="tight">
      <Divider />
      <InlineStack spacing="loose" blockAlignment="center">
        {badges.map((badge) => (
          <InlineStack
            key={badge.text}
            spacing="extraTight"
            blockAlignment="center"
          >
            <Text size="small">{badge.icon}</Text>
            <Text size="small" appearance="subdued">
              {badge.text}
            </Text>
          </InlineStack>
        ))}
      </InlineStack>
    </BlockStack>
  );
}
