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
import { useRouter } from "next/navigation";

const FormSchema = z
    .object({
        email: z.string().min(5).max(255).email("Invalid email address"),
        username: z.string().min(1, 'Username is required').max(255),
        password: z
            .string()
            .min(1, 'Password is required')
            .min(8, 'Password must be at least 8 characters'),
        confirmPassword: z.string().min(1, 'Confirm password is required'),
        terms: z.boolean().refine((data) => data === true, {
            message: 'You must accept the terms and conditions',
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords don\'t match',
        path: ['confirmPassword'],
    });

type FormData = z.infer<typeof FormSchema>;

export default function SignupPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const router = useRouter();
    
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<FormData>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            email: '',
            username: '',
            password: '',
            confirmPassword: '',
            terms: false,
        },
    });

const onSubmit = async (data: FormData) => {
    try {
        // Log what we're sending
        console.log('Sending data:', {
            email: data.email,
            username: data.username,
            password: '***' // masked for security
        });

        const response = await fetch('/api/register', {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: data.email,
                username: data.username,
                password: data.password,
            }),
        });

        const responseText = await response.text();
        console.log('Raw response:', responseText);

        let responseData;
        try {
            responseData = JSON.parse(responseText);
        } catch (e) {
            console.error('Failed to parse response:', responseText);
            throw new Error('Invalid server response');
        }

        if (!response.ok) {
            throw new Error(responseData.error || `Registration failed (${response.status})`);
        }

        const result = await signIn('credentials', {
            username: data.username,
            password: data.password,
            redirect: false,
        });

        if (result?.error) {
            throw new Error(result.error);
        }

        router.push('/');
        router.refresh();
    } catch (error) {
        console.error('Registration error:', error);
        setError('root', {
            message: error instanceof Error ? 
                error.message : 
                'Registration failed. Please try again.'
        });
    }
};

    const handleOAuthSignIn = (provider: 'github' | 'google') => {
        signIn(provider, { callbackUrl: '/' });
    };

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
                        <h1 className="text-3xl font-bold tracking-tighter">Create your account</h1>
                        <p className="text-muted-foreground">Join Hommie today and get started</p>
                    </div>
                    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="example@email.com"
                                {...register('email')}
                                aria-invalid={!!errors.email}
                            />
                            {errors.email && (
                                <p className="text-sm text-red-500">{errors.email.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="username">Username</Label>
                            <Input
                                id="username"
                                type="username"
                                placeholder="examplename"
                                {...register('username')}
                                aria-invalid={!!errors.username}
                            />
                            {errors.username && (
                                <p className="text-sm text-red-500">{errors.username.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <div className="relative">
                                <Input 
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    {...register('password')}
                                    aria-invalid={!!errors.password}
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
                                <p className="text-sm text-red-500">{errors.password.message}</p>
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">Confirm Password</Label>
                            <div className="relative">
                                <Input 
                                    id="confirmPassword"
                                    type={showConfirmPassword ? "text" : "password"}
                                    {...register('confirmPassword')}
                                    aria-invalid={!!errors.confirmPassword}
                                />
                                <Button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-100 hover:text-gray-500"
                                >
                                    {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </Button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                            )}
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="terms"
                                onCheckedChange={(checked) => {
                                    if (typeof checked === 'boolean') {
                                        const event = {
                                            target: {
                                                name: 'terms',
                                                value: checked,
                                            },
                                        };
                                        register('terms').onChange(event);
                                    }
                                }}
                                className="cursor-pointer"
                            />
                            <Label htmlFor="terms" className="text-sm cursor-pointer">
                                I agree to the <a href="#" className="text-primary-500 hover:underline">Terms of Service</a> and{" "}
                                <a href="#" className="text-primary-500 hover:underline">Privacy Policy</a>
                            </Label>
                        </div>
                        {errors.terms && (
                            <p className="text-sm text-red-500">{errors.terms.message}</p>
                        )}
                        {errors.root && (
                            <p className="text-sm text-red-500">{errors.root.message}</p>
                        )}
                        <Button 
                            type="submit" 
                            className="w-full"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Signing up...' : 'Sign up'}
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
                        <Button onClick={() => handleOAuthSignIn('github')}>
                            <Github size={20} className="mr-2"/>
                            Continue with Github
                        </Button>
                        <Button onClick={() => handleOAuthSignIn('google')}>
                            <Mail size={20} className="mr-2"/>
                            Continue with Google
                        </Button>
                    </div>
                    <div className="text-center text-sm">
                        Already have an account?{" "}
                        <a href="/auth/login" className="text-primary-500 hover:underline">
                            Sign in
                        </a>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}