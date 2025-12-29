const { z } = require("zod");

const registerSchema = z.object({
  username: z.string().min(3, "Username must be at least 3 characters"),

  firstName: z.string().min(1, "First name is required"),

  lastName: z.string().min(1, "Last name is required"),

  age: z
    .string()
    .refine(val => !isNaN(val) && Number(val) > 0, {
      message: "Age must be a valid number",
    }),

  email: z.string().email("Invalid email format"),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone number must be 10 digits"),

  address: z.string().min(5, "Address is required"),

  gender: z.enum(["male", "female", "others"], {
    errorMap: () => ({ message: "Gender is required" }),
  }),

  agree: z.literal("on", {
    errorMap: () => ({ message: "You must agree to terms" }),
  }),

  password: z.string().min(5, "Password must be at least 5 characters"),
});

module.exports = registerSchema;
