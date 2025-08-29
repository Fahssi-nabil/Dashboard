import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { url } from "inspector";
import Link from "next/link";
import Image from "next/image";
export function Loginn() {
  return (
    <div
      className="All_Login flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: 'url("/sky.jpg")',
      }}
    >
      <div className="absolute inset-0  backdrop-blur-sm"></div>
      <div className="Login bg-white/80 backdrop-blur-md shadow-2xl px-12 py-12 space-y-8 rounded-2xl w-full max-w-md">
        <div className="logo flex items-center justify-center gap-1">
          <Image src="/favicon.svg" alt="logo" width={50} height={50} />
        </div>
        {/* Title */}
        <div className="title flex items-center justify-center flex-col">
          <h1 className="text-xl font-bold">Login</h1>
        </div>

        {/* Email + Password */}
        <div className="login space-y-6">
          <div className="email">
            <div className="grid w-full items-center gap-2">
              <Label htmlFor="email" className="text-base font-medium">
                Email Address
              </Label>
              <Input
                type="email"
                id="email"
                placeholder="Enter your email"
                className="w-full h-12 text-lg"
              />
            </div>
          </div>
          <div className="password">
            <div className="grid w-full items-center gap-2">
              <Label htmlFor="password" className="text-base font-medium">
                Password
              </Label>
              <Input
                type="password"
                id="password"
                placeholder="Enter your password"
                className="w-full h-12 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Checkbox + Forgot */}
        <div className="another flex items-center justify-between text-base">
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" className="h-5 w-5" />
            <label htmlFor="remember">Keep me signed in</label>
          </div>
          <button className="text-blue-600 hover:underline">
            Forgot Password?
          </button>
        </div>

        {/* Button */}
        <div className="button">
          <Link href="/Welcom">
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
              Login
            </button>
          </Link>
        </div>
        <div className="Account flex items-center justify-center">
          <Link href="/SingUp">
            <h5 className="text-[14px] text-blue-600 cursor-pointer hover:underline">
              Don't Have an account?
            </h5>
          </Link>
        </div>
      </div>
    </div>
  );
}
