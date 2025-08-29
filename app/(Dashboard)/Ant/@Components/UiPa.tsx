export default function UiParentCard({ title, children }) {
  return (
    <div className="border  shadow p-4 mb-4 bg-white dark:bg-gray-800">
      <div className="border-b pb-2 mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
      <div>{children}</div>
    </div>
  );
}
