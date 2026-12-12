export default function Phone() {
  return (
    <div className="flex flex-col rounded border border-gray-200 bg-white p-4 shadow-sm">
      <img
        src="./images/vsphone.jpg"
        alt="Phone"
        className="mx-auto h-72 object-contain"
      />
      <h3 className="mt-4 text-xl font-semibold text-gray-900">
        VinSmart Live
      </h3>
      <div className="mt-3">
        <button className="rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700">
          Xem chi tiết
        </button>
      </div>
    </div>
  );
}
