// import Image from "next/image";
// import Link from "next/link";

// import backgroundImage from "/public/images/auth/background.svg";

// export default function AuthLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <div className="flex justify-between max-h-screen">
//       <div
//         className="w-8/12 bg-center bg-cover bg-no-repeat px-20 pt-8 border-none min-h-screen"
//         style={{ backgroundImage: `url(${backgroundImage.src})` }}
//       >
//         <Link href="/" className="flex gap-4 items-center justify-start w-fit">
//           <Image
//             src="/images/logo.svg"
//             alt="Impact AI logo"
//             width={40}
//             height={40}
//           ></Image>
//           <div className="text-[20px] font-medium">Impact AI</div>
//         </Link>
//       </div>
//       <div className="rounded-l-[32px] w-5/12 shadow-[0px_25px_30px_-12px_rgba(0,0,0,0.3)] ring-2 ring-gray-200 ring-opacity-50 -ml-18 bg-white">
//         {children}
//       </div>
//     </div>
//   );
// }

import Image from "next/image";
import Link from "next/link";

import backgroundImage from "/public/images/auth/background.svg";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex justify-between max-h-screen">
      <div
        className="w-8/12 bg-center bg-cover bg-no-repeat px-20 pt-8 border-none min-h-screen"
        style={{ backgroundImage: `url(${backgroundImage.src})` }}
      >
        <Link href="/" className="flex gap-4 items-center justify-start w-fit">
          <Image
            src="/images/logo.svg"
            alt="Impact AI logo"
            width={40}
            height={40}
          ></Image>
          <div className="text-[20px] font-medium">Impact AI</div>
        </Link>
      </div>
      <div className="rounded-l-[32px] w-5/12 shadow-[0px_25px_30px_-12px_rgba(0,0,0,0.3)] ring-2 ring-gray-200 ring-opacity-50 -ml-18 bg-white">
        {children}
      </div>
    </div>
  );
}
