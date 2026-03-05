import { MenuAdmin } from "@/components/admin/MenuAdmin";
import { requireLoginSessionOrDirect } from "@/lib/login/manage-login";

export default async function AdminPostLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireLoginSessionOrDirect();
  return (
    <>
      <MenuAdmin />
      {children}
    </>
  );
}
