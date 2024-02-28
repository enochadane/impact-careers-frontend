import { PulseLoader as Loader } from "react-spinners";
export default function PulseLoader({
  size,
  color = "white",
  ...props
}: {
  size: number;
  color?: string;
}) {
  return <Loader color={color} size={size} {...props} />;
}
