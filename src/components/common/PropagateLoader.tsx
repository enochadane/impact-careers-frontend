import { PropagateLoader as Loader } from "react-spinners";

export default function PropagateLoader({
  size,
  color = "#4ac55e",
  ...props
}: {
  size: number;
  color?: string;
}) {
  return <Loader size={size} color={color} {...props} />;
}
