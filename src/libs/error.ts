import { toast } from "sonner";

import { HttpError } from "@/libs/api";

export const ErrorMessage = {
  5000: {
    for: "internal",
    description: "เซิฟเวอร์ไม่มีการตอบกลับ"
  },
  5001: {
    for: "signupError",
    description: "อีเมลนี้มีผู้ใช้งานแล้ว"
  },
  5002: {
    for: "signinError",
    description: "รหัสผ่านไม่ถูกต้อง"
  },
  5003: {
    for: "signinError",
    description: "ไม่พบผู้ใช้งานในระบบ"
  }
};

export const handleError = (err: HttpError) => {
  const matchesErr = ErrorMessage[err.error.statusCode as keyof typeof ErrorMessage];
  if (matchesErr) {
    toast.error(matchesErr.description);
  } else {
    toast.error("มีข้อผิดพลาดเกิดขึ้น", { description: "กรุณาลองใหม่อีกครั้ง" });
  }
};
