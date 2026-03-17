"use client";

import { useState, useMemo } from 'react';
import { Search, ExternalLink } from 'lucide-react';
import { Product } from '@/data/products';

// Handle URL Fallback safely
const getFaviconUrl = (url?: string) => url ? `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=128` : '';

export default function ClientProductsGrid({ initialProducts }: { initialProducts: Product[] }) {
  const [search, setSearch] = useState('');

  const filteredProducts = useMemo(() => {
    return initialProducts.filter(p => p.title.toLowerCase().includes(search.toLowerCase()));
  }, [search, initialProducts]);

  return (
    <div className="flex flex-col gap-6">
      {/* Search Bar extracted from header for better encapsulation */}
      <div className="w-full max-w-md relative group">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400 group-focus-within:text-brand-orange transition-colors" />
        </div>
        <input
          type="text"
          placeholder="Search internal applications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="block w-full pl-10 pr-4 py-2.5 border border-[var(--border-color)] rounded-xl leading-5 bg-[var(--input-bg)] text-[var(--foreground)] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-orange/50 focus:border-brand-orange sm:text-sm transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-5">
        {filteredProducts.map((product) => {

          return (
            <div
              key={product.id}
              className="bg-[var(--background-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:border-brand-orange/40 transition-all duration-300 group flex flex-col h-fit"
            >
              {/* Image Section */}
              <div className="relative h-fit w-full overflow-hidden bg-gray-100 dark:bg-[#0F1624]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.bannerImage}
                  alt={product.title}
                  className="w-full h-[150px] object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />

                {product.logoUrl && (
                  <div className="absolute -bottom-1 -right-1 w-10 h-10 rounded-tl-xl rounded-br-2xl border-[3px] p-1 border-[var(--background-card)] overflow-hidden bg-white shadow-sm z-10 transition-colors duration-200">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.logoUrl}
                      alt={`${product.title} icon`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = getFaviconUrl(product.prodUrl);
                      }}
                    />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content Section */}
              <div className="p-4 flex flex-col flex-grow">
                <div className="mb-4">
                  <h3 className="font-semibold text-[15px] leading-tight text-[var(--foreground)] truncate" title={product.title}>
                    {product.title}
                  </h3>
                  {product.category && (
                    <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      {product.category}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 mt-auto">
                  {product.stageUrl && (
                    <a
                      href={product.stageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex justify-center items-center py-2 px-1 text-xs font-semibold rounded-lg transition-colors ${!product.prodUrl
                        ? "col-span-2 bg-brand-orange text-white hover:bg-orange-600"
                        : "bg-[var(--hover-bg)] text-[var(--foreground)] hover:bg-gray-200 dark:hover:bg-[#243552] border border-[var(--border-color)]"
                        }`}
                    >
                      {!product.prodUrl && <ExternalLink size={12} className="mr-1.5" />}
                      Stage
                    </a>
                  )}

                  {product.prodUrl && (
                    <a
                      href={product.prodUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex justify-center items-center py-2 px-1 text-xs font-semibold rounded-lg bg-brand-orange text-white hover:bg-orange-600 transition-colors shadow-sm ${!product.stageUrl ? "col-span-2" : ""
                        }`}
                    >
                      {!product.stageUrl && <ExternalLink size={12} className="mr-1.5" />}
                      Prod
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}

        {filteredProducts.length === 0 && (
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-gray-500 dark:text-gray-400">
            <Search size={48} className="mb-4 opacity-20" />
            <p className="text-lg font-medium text-[var(--foreground)]">No applications found</p>
            <p className="text-sm mt-1">Try adjusting your search query "{search}"</p>
          </div>
        )}
      </div>
    </div>
  );
}
