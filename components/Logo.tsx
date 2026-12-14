import Image from "next/image";

export default function Logo({ alto = 52 }: { alto?: number }) {
  return (
    <Image
      src="/images/logo-recortado.png"
      alt="Shammah Bebé"
      width={287}
      height={227}
      style={{ height: alto, width: "auto" }}
      priority
    />
  );
}
