import { ErrorMessage } from "@/components/ErrorMessage";

// export const metadata: Metadata = {
//   title: "Not Found",
// };

export default function NotFoundPage() {
  return (
    <ErrorMessage
      pageTitle="Not Found"
      content="Error 404 - The page you are trying to access does not exist"
      contentTitle="404"
    />
  );
}
