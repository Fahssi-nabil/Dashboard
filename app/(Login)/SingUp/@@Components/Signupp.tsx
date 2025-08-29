import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { url } from "inspector";
import Link from "next/link";
import Image from "next/image";
export function Signupp() {
  return (
    <div
      className="All_Login relative flex flex-col items-center justify-center min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: 'url("/sky.jpg")',
      }}
    >
      {/* Overlay باش يكون blur */}
      <div className="absolute inset-0 backdrop-blur-sm"></div>

      <div className="Login relative z-10 bg-white/80 shadow-2xl px-12 py-5 space-y-5 rounded-2xl w-full max-w-md">
        {/*Logo */}
        <div className="logo flex items-center justify-center gap-1">
          <Image src="/favicon.svg" alt="logo" width={50} height={50} />
        </div>
        {/* Title */}
        <div className="title flex items-center justify-center mb-10">
          <h1 className="text-xl font-bold">Sign up</h1>
        </div>

        {/* Inputs */}
        <div className="login space-y-5">
          <div className="name grid grid-cols-2 gap-5">
            <div className="grid w-full items-center gap-2">
              <Label htmlFor="name" className="text-base font-medium">
                First Name*
              </Label>
              <Input
                type="text"
                id="name"
                placeholder="John"
                className="w-full h-12 text-lg"
              />
            </div>
            <div className="grid w-full items-center gap-2">
              <Label htmlFor="name" className="text-base font-medium">
                Last Name*
              </Label>
              <Input
                type="text"
                id="name"
                placeholder="Doe"
                className="w-full h-12 text-lg"
              />
            </div>
          </div>

          <div className="Company">
            <div className="grid w-full items-center gap-2">
              <Label htmlFor="company" className="text-base font-medium">
                Company
              </Label>
              <Input
                type="text"
                id="company"
                placeholder="Enter your Company"
                className="w-full h-12 text-lg"
              />
            </div>
          </div>

          <div className="email">
            <div className="grid w-full items-center gap-2">
              <Label htmlFor="email" className="text-base font-medium">
                Email Address*
              </Label>
              <Input
                type="email"
                id="email"
                placeholder="demo@gmail.com"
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
                placeholder="*****"
                className="w-full h-12 text-lg"
              />
            </div>
          </div>
        </div>

        {/* Checkbox + Forgot */}
        <div className="another flex items-center justify-between text-[12px] text-center">
          <p>
            By Signing up, you agree to our{" "}
            <span className="text-blue-400">Terms of Service</span> and{" "}
            <span className="text-blue-400">Privacy Policy</span>
          </p>
        </div>

        {/* Button */}
        <div className="button">
          <Link href="/Signin">
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition">
              Login
            </button>
          </Link>
        </div>
        <div className="account flex items-center justify-center">
          <Link href="/">
            <h5 className="text-base text-blue-600 cursor-pointer hover:underline">
              Already have an account?
            </h5>
          </Link>
        </div>
      </div>
    </div>
  );
}
