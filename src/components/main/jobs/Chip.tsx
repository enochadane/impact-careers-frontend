export default function Chip({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-3xl bg-gray-100 px-5 py-1 !text-nowrap">
      {children}
    </div>
  );
}
