import { z } from "zod";

export const roleOptions = [
  { label: "Frontend Engineer", value: "frontend-engineer" },
  { label: "Backend Engineer", value: "backend-engineer" },
  { label: "Product Designer", value: "product-designer" },
];

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(3, "Full name must be at least 3 characters long"),
    email: z.email("Enter a valid email address"),
    phoneNumber: z
      .string()
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number must be 15 digits or fewer")
      .regex(/^\d+$/, "Phone number should contain digits only"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .regex(/[A-Z]/, "Password must include an uppercase letter")
      .regex(/[0-9]/, "Password must include a number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    profileImage: z
      .any()
      .refine((file) => file instanceof File, "Profile image is required")
      .refine(
        (file) => !file || ["image/png", "image/jpeg"].includes(file.type),
        "Upload a PNG or JPEG image",
      ),
    role: z.string().min(1, "Select a role"),
    termsAccepted: z.literal(true, {
      errorMap: () => ({
        message: "You must accept the terms and conditions",
      }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const defaultValues = {
  fullName: "",
  email: "",
  phoneNumber: "",
  password: "",
  confirmPassword: "",
  profileImage: null,
  role: "",
  termsAccepted: false,
};

export const registrationSteps = [
  {
    id: "personal",
    title: "Personal Information",
    description: "Tell us who you are so we can personalize your workspace.",
    fields: ["fullName", "email", "phoneNumber"],
  },
  {
    id: "account",
    title: "Account Details",
    description: "Create secure credentials for your new account.",
    fields: ["password", "confirmPassword"],
  },
  {
    id: "additional",
    title: "Additional Details",
    description: "Finish your profile and confirm your registration.",
    fields: ["profileImage", "role", "termsAccepted"],
  },
];
