import Phone from "./phone";
export default function List() {
  return (
    <div className="grid grid-cols-1 gap-4 rounded border border-orange-400 p-4 md:grid-cols-3">
      <Phone />
      <Phone />
      <Phone />
    </div>
  );
}
