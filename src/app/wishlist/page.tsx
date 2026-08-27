import { WishlistView } from "@/components/wishlist/wishlist-view";
import { Container } from "@/components/ui/container";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces you have saved on Slekco.",
};

export default function WishlistPage() {
  return (
    <Container className="py-10 sm:py-14">
      <p className="eyebrow">Saved</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Wishlist</h1>
      <div className="mt-10">
        <WishlistView />
      </div>
    </Container>
  );
}
