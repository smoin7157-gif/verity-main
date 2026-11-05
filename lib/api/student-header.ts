import { getSeed } from "@/lib/seed";
import { jsonError } from "@/lib/api/http";

export function requireStudentId(request: Request): string | Response {
  const studentId = request.headers.get("X-Student-Id")?.trim();
  if (!studentId) {
    return jsonError(401, "Missing X-Student-Id header");
  }

  const student = getSeed().users.find(
    (user) => user.id === studentId && user.role === "student",
  );
  if (!student) {
    return jsonError(403, "Unknown student id");
  }

  return studentId;
}
