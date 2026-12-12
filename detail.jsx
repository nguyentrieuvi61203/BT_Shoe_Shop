export default function Detail() {
  return (
    <div className="mt-6 flex flex-col gap-6 rounded border border-orange-400 p-6 md:flex-row">
      <div className="flex flex-col items-center md:w-1/3">
        <h3 className="mb-4 text-2xl font-semibold text-gray-900">
          VinSmart Live
        </h3>
        <img
          src="./images/vsphone.jpg"
          alt="Phone"
          className="h-72 object-contain"
        />
      </div>

      <div className="flex-1">
        <h3 className="mb-4 border-b pb-3 text-2xl font-semibold text-gray-900">
          Thông số kỹ thuật
        </h3>
        <table className="w-full text-sm text-gray-700">
          <tbody>
            <tr className="border-b">
              <td className="w-1/3 py-3">Màn hình</td>
              <td className="py-3">AMOLED, 6.2", Full HD+</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Hệ điều hành</td>
              <td className="py-3">Android 9.0 (Pie)</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Camera trước</td>
              <td className="py-3">20 MP</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Camera sau</td>
              <td className="py-3">Chính 48 MP & Phụ 8 MP, 5 MP</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">RAM</td>
              <td className="py-3">4 GB</td>
            </tr>
            <tr>
              <td className="py-3">ROM</td>
              <td className="py-3">64 GB</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
