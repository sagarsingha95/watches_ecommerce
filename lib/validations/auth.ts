import z from "zod";

export const registerSchema = z.object({
    name:z.string().trim().min(2,"Name must contain atleast 2 characters").max(50,"Name must not exceed 50 characters."),
    email:z.string().trim().email("Please enter a valid email address").transform((value)=>value.toLowerCase()),
    password:z.string().min(8,"Password must be atleast 8 characters").max(72,"Password must not exceed 72 characters")
})

export const loginSchema = z.object({
    email:z.string().trim().email("Please enter a valid email address").transform((value)=>value.toLowerCase()),
    password:z.string().min(1,"Password is required").max(72,"Invalid password"),
});

export type RegisterInput = z.infer<typeof registerSchema>;