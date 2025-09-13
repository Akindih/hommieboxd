'use client'
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Github, Mail } from "lucide-react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

const FormSchema = z
    .object({
    username: z.string().min(1, 'Username is required').max(255),
    password: z.string().min(1, 'Password is required'),
        rememberMe: z.boolean().optional(),
    });

type FormData = z.infer<typeof FormSchema>;

export default function SigninPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const callbackUrl = searchParams.get('callbackUrl') || '/';

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormData>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            username: '',
            password: '',
            rememberMe: false,
        },
    });

    const onSubmit = async (data: FormData) => {
        try {
            const result = await signIn('credentials', {
                username: data.username,
                password: data.password,
                redirect: false,
                callbackUrl,
            });

            if (result?.error) {
                setError('Invalid username or password');
                return;
            }

            router.push(callbackUrl);
            router.refresh();
        } catch (error) {
            setError('An error occurred during sign in');
        }
    };
    const handleOAuthSignIn = (provider: 'github' | 'google') => {
        signIn(provider, { callbackUrl });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center p-3">
            <motion.div
                initial={{opacity: 0, y: -20}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.5}}
                className="w-full max-w-md"
            >
                <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
                    <div className="text-center space-y-2">
                        <h1 className="text-3xl font-bold tracking-tighter">Welcome to Hommie</h1>
                        <p className="text-muted-foreground">Enter your credentials to access your account</p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-500 p-3 rounded-md">
                            {error}
                        </div>
                    )}

                    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                                id="username"
                                type="username"
                                placeholder="Your username"
                                {...register('username')}
                                aria-invalid={errors.username ? "true" : "false"}
                            />
                            {errors.username && (
                                <p className="text-red-500 text-sm">{errors.username.message}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    {...register('password')}
                                    aria-invalid={errors.password ? "true" : "false"}
                                />
                                <Button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-100 hover:text-gray-500"
                                >
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </Button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-sm">{errors.password.message}</p>
                            )}
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="rememberMe"
                                    className="size-6 shrink-0"
                                    {...register('rememberMe')}
                                />
                                <label htmlFor="rememberMe" className="text-md">
                                    Remember me
                                </label>
                            </div>
                            <a href="#" className="text-sm text-primary-500 hover:underline">
                                Forgot password?
                            </a>
                        </div>

                        <Button 
                            type="submit" 
                            className="w-full"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Signing in..." : "Sign in"}
                        </Button>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t"/>
                        </div>
                        <div className="relative flex justify-center text-sm uppercase">
                            <span className="px-2 bg-white text-muted-foreground">or continue with</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <Button
                            type="button"
                            onClick={() => handleOAuthSignIn('github')}
                            className=""
                        >
                            <Github size={20} className="mr-2"/>
                            Continue with Github
                        </Button>
                        <Button
                            type="button"
                            onClick={() => handleOAuthSignIn('google')}
                            className=""
                        >
                            <Mail size={20} className="mr-2"/>
                            Continue with Google
                        </Button>
                    </div>

                    <div className="text-center text-sm">
                        Don't have an account?{" "}
                        <a href="/auth/signup" className="text-primary-500 hover:underline">
                            Sign up
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}