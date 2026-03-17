import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { allProducts } from "@/data/products";
import Image from "next/image";
import ClientProductsGrid from "./ClientProductsGrid";

export default async function HomePage() {
  const session = await getSession();

  if (!session) {
    // SSR guard — redirects to login before any HTML is sent to the browser
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-[var(--background)] transition-colors duration-200">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--border-color)] transition-colors duration-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-4 w-full sm:w-auto">
            {/* Logo */}
            <div className="bg-white p-1 rounded-lg flex-shrink-0 shadow-sm border border-gray-100">
              <Image src="/logo.png" alt="Calance Logo" width={112} height={28} className="h-7 w-auto object-contain" priority />
            </div>
            
            {/* User Info & Logout (Desktop) */}
            <div className="hidden sm:flex items-center gap-3 ml-4 border-l pl-4 border-[var(--border-color)]">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[var(--foreground)] leading-none">{session.name || session.email}</span>
              </div>
              <a 
                href="/api/auth/logout" 
                className="text-xs font-medium text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 rounded transition-colors"
              >
                Logout
              </a>
            </div>
          </div>

          <div className="w-full flex items-center justify-between sm:hidden">
             {/* User Info & Logout (Mobile) */}
             <span className="text-sm font-medium text-[var(--foreground)] truncate max-w-[150px]">{session.name || session.email}</span>
             <a 
                href="/api/auth/logout" 
                className="text-xs font-medium text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 px-2 py-1 rounded transition-colors"
              >
                Logout
              </a>
          </div>

        </div>
      </header>

      {/* Main Content containing the interactive search grid (Client Component) */}
      <main className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <ClientProductsGrid initialProducts={allProducts} />
      </main>
    </div>
  );
}
