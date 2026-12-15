import { Suspense, use } from "react";
import { ErrorBoundary } from "react-error-boundary";

const loadCarts = async () => {
  const res = await fetch("https://dummyjson.com/carts");
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await res.json();
  return data.carts;
};

const cartPromise = loadCarts();

const CartList = () => {
  const carts = use(cartPromise);
  return (
  <div className="max-w-7xl mx-auto px-4 py-8">
    <h1 className="text-center text-2xl font-bold text-gray-900 mb-6">
      Total {carts.length} Carts found
    </h1>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {carts.map((cart, index) => (
        <div
          key={cart.id ?? index}
          className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col"
        >
          {/* Cart Header */}
          <div className="bg-gray-50 px-5 py-4 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Cart #{cart.id}
              </h2>
              <p className="text-xs text-gray-500">User ID: {cart.userId}</p>
            </div>
            <span className="text-xs font-medium bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              {cart.totalProducts} products · {cart.totalQuantity} qty
            </span>
          </div>

          {/* Cart Products List */}
          <div className="divide-y divide-gray-100 px-5 flex-1">
            {cart.products.map((item) => (
              <div key={item.id} className="py-4 flex items-center gap-4">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-16 h-16 object-cover rounded-lg bg-gray-100 shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-gray-800 truncate">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                    <span>
                      ${item.price} × {item.quantity}
                    </span>
                    <span className="bg-emerald-100 text-emerald-700 font-medium px-2 py-0.5 rounded-full">
                      -{item.discountPercentage}%
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-gray-900">
                    ${item.discountedTotal.toFixed(2)}
                  </p>
                  <p className="text-xs text-gray-400 line-through">
                    ${item.total.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Footer */}
          <div className="bg-gray-50 px-5 py-4 border-t border-gray-200 flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Discounted Total</p>
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-bold text-gray-900">
                  ${cart.discountedTotal.toFixed(2)}
                </span>
                <span className="text-sm text-gray-400 line-through">
                  ${cart.total.toFixed(2)}
                </span>
              </div>
            </div>

            <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium py-2 px-5 rounded-lg transition-colors cursor-pointer">
              Checkout
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);
};

const Carts19 = () => {
  return (
    <ErrorBoundary fallback={<p>Something went wrong</p>}>
      <Suspense
        fallback={
          <h2 className="mb-6 text-center text-2xl font-bold tracking-tight text-gray-900">
            Loading carts
          </h2>
        }
      >
        <CartList />
      </Suspense>
    </ErrorBoundary>
  );
};
export default Carts19;