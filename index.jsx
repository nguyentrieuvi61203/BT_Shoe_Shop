import List from "./list";
import Detail from "./detail";

export default function ShoppingPhone() {
  return (
    <div className="mx-auto max-w-6xl p-6">
      <h1 className="mb-4 text-3xl font-semibold text-green-600">
        Danh sách sản phẩm
      </h1>
      <List />
      <Detail />
    </div>
  );
}
