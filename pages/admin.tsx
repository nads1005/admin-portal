import { withAuth } from "../lib/withAuth";

export const getServerSideProps = withAuth({
  roles: ["admin", "verifier"],
});

export default function AdminPage() {
  return <div>Admin Content</div>;
}
