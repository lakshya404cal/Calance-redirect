import { ExternalLink } from "lucide-react";
import Image from "next/image";

import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const session = await getSession();

  if (session) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col items-center justify-center p-4 transition-colors duration-200">
      <div className="w-full max-w-sm bg-[var(--background-card)] border border-[var(--border-color)] rounded-2xl p-8 shadow-xl flex flex-col items-center text-center">
        
        <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 mb-6">
          <Image 
            src="/logo.png" 
            alt="Calance Logo" 
            width={180} 
            height={48}
            className="h-10 w-auto object-contain"
            priority
          />
        </div>

        <h1 className="text-xl font-semibold text-[var(--foreground)] mb-2">
          Internal Applications
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
          Sign in with your Calance account to access the directory.
        </p>

        <a
          href="/api/auth/login"
          className="w-full flex items-center justify-center gap-2 bg-brand-orange text-white py-3 px-4 rounded-xl font-medium hover:bg-orange-600 focus:ring-4 focus:ring-brand-orange/30 transition-all shadow-sm"
        >
          Sign in with Calance
          <ExternalLink size={16} />
        </a>

      </div>
    </div>
  );
}
