import SelectTierHandler from "./SelectTierHandler";
import { Button } from "@/components/ui/button";
import DiscountCouponInput from "./DiscountCouponInput";
export default function CheckOutPage() {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto py-12 px-4 md:px-0">
      <div className="flex flex-col gap-4">
        <img
          src="/placeholder.svg"
          alt="Course Thumbnail"
          width={400}
          height={300}
          className="rounded-lg object-cover"
          style={{ aspectRatio: "400/300", objectFit: "cover" }}
        />
        <div className="grid gap-2">
          <h1 className="text-2xl font-bold">Mastering React for Beginners</h1>
          <p className="text-muted-foreground">
            Learn the fundamentals of React and build your first web
            application.
          </p>
        </div>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-4">
          <h2 className="text-lg font-semibold">Select a Plan</h2>
          <SelectTierHandler />
        </div>
        <div className="grid gap-4">
          <h2 className="text-lg font-semibold">Apply Coupon</h2>
          <DiscountCouponInput />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <p>Subtotal</p>
            <p className="font-bold">$199</p>
          </div>
          <div className="flex items-center justify-between">
            <p>Discount</p>
            <p className="font-bold text-green-500">-$50</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="font-bold">Total</p>
            <p className="font-bold">$149</p>
          </div>
        </div>
        <Button size="lg" className="w-full">
          Pay Now
        </Button>
      </div>
    </div>
  );
}
