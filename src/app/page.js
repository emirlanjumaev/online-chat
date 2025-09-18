import ProtectedRoute from "@/components/ProtectedRoute";
import Home from "@/features/Home";

export default function page() {
  return (
    <ProtectedRoute>
      <Home />
    </ProtectedRoute>
  );
}
