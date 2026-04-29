export default function CartCheckout() {
  return (
    <div className="pt-10 pb-24 sm:pt-16 sm:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Your Cart</h2>
          <p className="mt-2 text-lg leading-8 text-muted-foreground">
            Review your items and proceed to checkout.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <p className="text-center text-muted-foreground">Your cart is currently empty.</p>
        </div>
      </div>
    </div>
  );
}
