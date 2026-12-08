<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>STYLE now — Curated Everyday Edit</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://unpkg.com/lucide@latest"></script>
  <style>
    :root {
      --bg-alabaster: #FAF9F6;
      --ink-charcoal: #141413;
      --accent-terracotta: #C85A32;
      --border-hairline: #E7E4DD;
    }

    body {
      font-family: 'Plus Jakarta Sans', sans-serif;
      background-color: #1A1917;
      color: #141413;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;
    }

    .font-editorial {
      font-family: 'Cormorant Garamond', Georgia, serif;
    }

    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }

    @keyframes sheetRise {
      from {
        transform: translateY(100%);
        opacity: 0.75;
      }
      to {
        transform: translateY(0);
        opacity: 1;
      }
    }

    .animate-sheet-rise {
      animation: sheetRise 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
  </style>
</head>
<body class="min-h-screen flex justify-center items-start sm:items-center sm:py-4 bg-[#1A1917] text-[#141413]">

  <div id="style-now-shell" class="relative w-full max-w-[430px] h-[100dvh] sm:h-[850px] sm:max-h-[92vh] bg-[#FAF9F6] sm:rounded-[38px] sm:border-[8px] sm:border-[#2C2A27] sm:shadow-[0_24px_70px_rgba(0,0,0,0.55)] overflow-hidden flex flex-col">

    <!-- Top Announcement Bar -->
    <div class="bg-[#141413] text-[#FAF9F6] text-[10px] font-semibold py-1.5 px-4 text-center tracking-[0.18em] uppercase shrink-0 flex items-center justify-center gap-2">
      <span class="w-1.5 h-1.5 rounded-full bg-[#C85A32]"></span>
      <span>CODE <strong class="text-[#E88B68] font-extrabold">STYLE10</strong> FOR 10% OFF • INDIAN SIZES S–XL</span>
    </div>

    <!-- 1. STICKY TOP HEADER -->
    <header class="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E7E4DD] px-4 h-16 flex items-center justify-between shrink-0">
      <button onclick="switchTab('home')" class="flex items-center gap-2.5 text-left active:opacity-80 transition group">
        <div class="w-8 h-8 rounded-full bg-[#141413] text-[#FAF9F6] flex items-center justify-center border border-[#141413] group-hover:bg-[#C85A32] group-hover:border-[#C85A32] transition-colors">
          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <rect x="4" y="4" width="16" height="16" rx="4" />
            <circle cx="12" cy="12" r="3.5" />
          </svg>
        </div>
        <div class="flex flex-col">
          <div class="flex items-baseline gap-1.5 leading-none">
            <span class="font-editorial font-bold text-[23px] tracking-tight text-[#141413]">STYLE</span>
            <span class="font-editorial italic font-bold text-[22px] text-[#C85A32]">now</span>
          </div>
          <span class="text-[8.5px] font-bold uppercase tracking-[0.22em] text-[#7A756D] mt-0.5">
            CURATED EVERYDAY EDIT
          </span>
        </div>
      </button>

      <div class="flex items-center gap-1.5">
        <button
          onclick="toggleSearchBar()"
          aria-label="Toggle search"
          class="w-9 h-9 rounded-full bg-white border border-[#E7E4DD] hover:border-[#141413] active:scale-95 flex items-center justify-center text-[#141413] transition"
        >
          <i data-lucide="search" class="w-4 h-4"></i>
        </button>

        <button
          onclick="openFilterSortSheet()"
          aria-label="Filter and sort"
          class="w-9 h-9 rounded-full bg-white border border-[#E7E4DD] hover:border-[#141413] active:scale-95 flex items-center justify-center text-[#141413] transition"
        >
          <i data-lucide="sliders-horizontal" class="w-4 h-4"></i>
        </button>

        <button
          onclick="switchTab('bag')"
          aria-label="Open shopping bag"
          class="relative w-9 h-9 rounded-full bg-[#C85A32] hover:bg-[#B24D28] text-white active:scale-95 flex items-center justify-center transition shadow-xs"
        >
          <i data-lucide="shopping-bag" class="w-4 h-4 stroke-[2.2]"></i>
          <span
            id="header-bag-count"
            class="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#141413] text-[#FAF9F6] text-[10px] font-extrabold flex items-center justify-center border-2 border-[#FAF9F6]"
          >
            0
          </span>
        </button>
      </div>
    </header>

    <!-- Collapsible Live Search Bar -->
    <div id="search-drawer" class="hidden bg-[#F3F1EC] border-b border-[#E7E4DD] px-4 py-2.5 shrink-0">
      <div class="relative flex items-center">
        <i data-lucide="search" class="w-4 h-4 text-[#7A756D] absolute left-3"></i>
        <input
          id="live-search-input"
          type="text"
          oninput="handleSearchInput()"
          placeholder="Search linen shirts, denim, totes, loafers..."
          class="w-full pl-9 pr-14 py-2 text-xs font-medium bg-white text-[#141413] placeholder-[#8E8980] border border-[#E7E4DD] rounded-xl focus:outline-none focus:border-[#C85A32]"
        />
        <button
          onclick="clearSearchInput()"
          class="absolute right-2.5 text-[11px] font-bold text-[#C85A32] hover:text-[#141413] px-1.5 py-0.5"
        >
          Clear
        </button>
      </div>
    </div>

    <!-- SCROLLABLE MAIN CONTENT AREA -->
    <main id="main-scroll-view" class="flex-1 overflow-y-auto no-scrollbar pb-24">

      <!-- TAB 1: HOME STOREFRONT -->
      <div id="view-home" class="space-y-4 pt-3.5">
        <section class="px-4">
          <div class="rounded-3xl bg-[#141413] text-[#FAF9F6] p-5 border border-[#2B2926] relative overflow-hidden">
            <div class="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#C85A32]/20 blur-2xl pointer-events-none"></div>

            <div class="relative z-10 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.2em] text-[#B8B2A8]">
              <span class="text-[#E88B68]">SEASONAL EDIT • 01</span>
              <span>INDIAN SIZES S–XL</span>
            </div>

            <div class="relative z-10 mt-3 space-y-1.5">
              <h1 class="font-editorial text-[34px] leading-[1.02] font-bold text-[#FAF9F6]">
                Effortless polish with <span class="italic font-semibold text-[#E88B68]">STYLE now</span>
              </h1>
              <p class="text-xs text-[#C8C3B9] leading-relaxed pt-0.5">
                Curated drops with live stock counts, video previews, discounts, and Indian standard sizes S, M, L &amp; XL.
              </p>
            </div>

            <div class="relative z-10 mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
              <button
                onclick="selectCategory('All')"
                class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#C85A32] hover:bg-[#B44E29] text-white text-xs font-bold tracking-wide active:scale-95 transition"
              >
                <span>Shop Featured Edit</span>
                <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
              </button>
              <span class="text-[10px] uppercase tracking-[0.14em] text-[#A6A096] font-semibold">
                7-Day Easy Returns
              </span>
            </div>
          </div>
        </section>

        <section class="space-y-2">
          <div class="px-4 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7A756D]">Browse Categories</span>
            <span id="current-sort-pill" class="text-[10px] font-bold uppercase tracking-wider text-[#C85A32] bg-[#C85A32]/10 px-2.5 py-0.5 rounded-full">
              Featured
            </span>
          </div>
          <div id="category-chips-container" class="flex gap-2 overflow-x-auto no-scrollbar px-4"></div>
        </section>

        <section class="px-4">
          <div id="product-grid" class="grid grid-cols-2 gap-3"></div>
        </section>

        <section class="px-4 pt-1 pb-3">
          <div class="rounded-2xl bg-white border border-[#E7E4DD] p-4 text-center space-y-1.5">
            <p class="font-editorial text-xl font-bold text-[#141413]">
              STYLE <span class="italic text-[#C85A32]">now</span>
            </p>
            <p class="text-[11px] text-[#7A756D]">
              Thoughtful wardrobe staples crafted for everyday comfort &amp; confidence.
            </p>
          </div>
        </section>
      </div>

      <!-- TAB 2: EXPLORE & STYLE GUIDE -->
      <div id="view-explore" class="hidden px-4 pt-4 space-y-4">
        <div>
          <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C85A32]">STYLE NOW WARDROBE</span>
          <h2 class="font-editorial text-3xl font-bold text-[#141413] leading-tight">Explore by Category</h2>
          <p class="text-xs text-[#6E6960] mt-0.5">Tap any category to filter the curated edit.</p>
        </div>

        <div id="explore-categories-grid" class="grid grid-cols-2 gap-3"></div>

        <div class="rounded-2xl bg-[#141413] text-[#FAF9F6] p-4 space-y-2">
          <span class="text-[10px] font-bold uppercase tracking-[0.18em] text-[#E88B68]">INDIAN SIZE GUIDE</span>
          <h3 class="font-editorial text-xl font-bold">Standard Indian Fit (S, M, L, XL)</h3>
          <p class="text-xs text-[#C8C3B9] leading-relaxed">
            S (IN 36 • ~36" chest), M (IN 38 • ~38" chest), L (IN 40 • ~40" chest), XL (IN 42 • ~42" chest). Open any item to see exact measurements and remaining stock per size.
          </p>
        </div>
      </div>

      <!-- TAB 3: SAVED / WISHLIST -->
      <div id="view-saved" class="hidden px-4 pt-4 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C85A32]">PERSONAL EDIT</span>
            <h2 class="font-editorial text-3xl font-bold text-[#141413] leading-tight">Saved Items</h2>
          </div>
          <span id="saved-count-badge" class="px-3 py-1 rounded-full bg-[#141413] text-[#FAF9F6] text-xs font-bold">
            0 Saved
          </span>
        </div>

        <div id="saved-grid" class="grid grid-cols-2 gap-3"></div>
      </div>

      <!-- TAB 4: SHOPPING BAG & EXPRESS CHECKOUT -->
      <div id="view-bag" class="hidden px-4 pt-4 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <span class="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C85A32]">STYLE NOW BAG</span>
            <h2 class="font-editorial text-3xl font-bold text-[#141413] leading-tight">Shopping Bag</h2>
          </div>
          <button
            id="clear-bag-btn"
            onclick="clearBag()"
            class="hidden text-xs font-bold text-[#C85A32] hover:underline"
          >
            Clear Bag
          </button>
        </div>

        <div id="bag-items-container" class="space-y-2.5"></div>

        <div id="bag-checkout-panel" class="hidden space-y-3.5 pt-1">
          <div class="bg-white p-3.5 rounded-2xl border border-[#E7E4DD] space-y-2">
            <div class="flex items-center justify-between">
              <label for="promo-input" class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6E6960]">
                Promo Code
              </label>
              <button onclick="fillPromoHint()" class="text-[10px] font-bold text-[#C85A32] underline">
                Use STYLE10 (10% Off)
              </button>
            </div>
            <div class="flex gap-2">
              <input
                id="promo-input"
                type="text"
                placeholder="Enter STYLE10"
                class="flex-1 px-3 py-2 text-xs font-bold uppercase bg-[#FAF9F6] border border-[#E7E4DD] rounded-xl focus:outline-none focus:border-[#C85A32]"
              />
              <button
                onclick="applyPromoCode()"
                class="px-4 py-2 rounded-xl bg-[#141413] hover:bg-[#C85A32] text-white text-xs font-bold active:scale-95 transition"
              >
                Apply
              </button>
            </div>
            <p id="promo-feedback" class="text-[11px] text-[#7A756D]">
              Get 10% off your entire STYLE now bag with code <strong class="text-[#141413]">STYLE10</strong>.
            </p>
          </div>

          <div class="bg-white p-4 rounded-2xl border border-[#E7E4DD] space-y-2 text-xs">
            <div class="flex justify-between text-[#6E6960]">
              <span>Subtotal</span>
              <span id="summary-subtotal" class="font-semibold text-[#141413]">₹0</span>
            </div>
            <div id="summary-discount-row" class="hidden justify-between text-emerald-700 font-semibold">
              <span>Promo Discount (STYLE10 - 10%)</span>
              <span id="summary-discount">-₹0</span>
            </div>
            <div class="flex justify-between text-[#6E6960]">
              <span>Delivery</span>
              <span id="summary-delivery" class="font-bold text-emerald-700">FREE</span>
            </div>
            <div class="border-t border-[#E7E4DD] pt-2.5 flex justify-between text-sm font-extrabold text-[#141413]">
              <span>Total Payable</span>
              <span id="summary-total">₹0</span>
            </div>
          </div>

          <form onsubmit="handleCheckoutSubmit(event)" class="bg-white p-4 rounded-2xl border border-[#E7E4DD] space-y-3">
            <h3 class="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#141413] flex items-center gap-1.5">
              <i data-lucide="lock" class="w-3.5 h-3.5 text-[#C85A32]"></i>
              <span>Express Checkout</span>
            </h3>

            <input
              id="customer-name"
              type="text"
              required
              placeholder="Full Name"
              class="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#E7E4DD] rounded-xl focus:outline-none focus:border-[#C85A32]"
            />
            <input
              id="customer-phone"
              type="tel"
              required
              placeholder="Mobile Number"
              class="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#E7E4DD] rounded-xl focus:outline-none focus:border-[#C85A32]"
            />
            <input
              id="customer-address"
              type="text"
              required
              placeholder="Street Address, City & Pincode"
              class="w-full px-3.5 py-2.5 text-xs bg-[#FAF9F6] border border-[#E7E4DD] rounded-xl focus:outline-none focus:border-[#C85A32]"
            />

            <div class="grid grid-cols-2 gap-2 pt-0.5">
              <label class="cursor-pointer">
                <input type="radio" name="payment-method" value="Cash on Delivery" checked class="peer sr-only" />
                <div class="p-2.5 rounded-xl border border-[#E7E4DD] peer-checked:border-[#141413] peer-checked:bg-[#141413] peer-checked:text-white text-center text-xs font-bold transition">
                  Cash on Delivery
                </div>
              </label>
              <label class="cursor-pointer">
                <input type="radio" name="payment-method" value="UPI & Cards" class="peer sr-only" />
                <div class="p-2.5 rounded-xl border border-[#E7E4DD] peer-checked:border-[#141413] peer-checked:bg-[#141413] peer-checked:text-white text-center text-xs font-bold transition">
                  UPI &amp; Cards
                </div>
              </label>
            </div>

            <button
              id="place-order-btn"
              type="submit"
              class="w-full py-3.5 rounded-2xl bg-[#C85A32] hover:bg-[#B24D28] active:scale-[0.99] text-white font-extrabold text-sm shadow-md transition"
            >
              Place Order • <span id="checkout-submit-total">₹0</span>
            </button>
          </form>
        </div>
      </div>

    </main>

    <!-- 5. FIXED BOTTOM NAVIGATION BAR -->
    <nav class="absolute bottom-0 inset-x-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#E7E4DD] px-2 py-2 flex items-center justify-around">
      <button
        id="nav-btn-home"
        onclick="switchTab('home')"
        class="flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-xl text-[#141413] transition"
      >
        <i data-lucide="home" class="w-5 h-5"></i>
        <span class="text-[10px] font-extrabold">Home</span>
      </button>

      <button
        id="nav-btn-explore"
        onclick="switchTab('explore')"
        class="flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-xl text-[#8A847A] hover:text-[#141413] transition"
      >
        <i data-lucide="compass" class="w-5 h-5"></i>
        <span class="text-[10px] font-semibold">Explore</span>
      </button>

      <button
        id="nav-btn-saved"
        onclick="switchTab('saved')"
        class="relative flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-xl text-[#8A847A] hover:text-[#141413] transition"
      >
        <i data-lucide="heart" class="w-5 h-5"></i>
        <span id="nav-saved-dot" class="hidden absolute top-1 right-3 w-2 h-2 rounded-full bg-[#C85A32]"></span>
        <span class="text-[10px] font-semibold">Saved</span>
      </button>

      <button
        id="nav-btn-bag"
        onclick="switchTab('bag')"
        class="relative flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-xl text-[#8A847A] hover:text-[#141413] transition"
      >
        <i data-lucide="shopping-bag" class="w-5 h-5"></i>
        <span id="nav-bag-badge" class="hidden absolute top-0.5 right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#C85A32] text-white text-[9px] font-extrabold items-center justify-center">
          0
        </span>
        <span class="text-[10px] font-semibold">Bag</span>
      </button>
    </nav>

    <!-- 4. SLIDE-UP PRODUCT DETAIL SHEET -->
    <div
      id="detail-sheet-backdrop"
      onclick="closeDetailSheet(event)"
      class="hidden absolute inset-0 z-40 bg-[#141413]/60 backdrop-blur-[2px] flex-col justify-end"
    >
      <div onclick="event.stopPropagation()" class="bg-[#FAF9F6] rounded-t-[28px] max-h-[90%] flex flex-col overflow-hidden shadow-2xl animate-sheet-rise border-t border-[#E7E4DD]">
        <div class="pt-2.5 pb-1 flex justify-center shrink-0">
          <div class="w-10 h-1 rounded-full bg-[#D5CFC4]"></div>
        </div>

        <div class="overflow-y-auto no-scrollbar px-5 pb-6 space-y-4">
          <div id="detail-visual-box" class="relative rounded-2xl overflow-hidden border border-[#E7E4DD] h-48 flex items-center justify-center">
            <button
              onclick="closeDetailSheet()"
              aria-label="Close product details"
              class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-white/90 text-[#141413] flex items-center justify-center border border-[#E7E4DD]"
            >
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
            <button
              id="detail-wishlist-btn"
              aria-label="Toggle wishlist"
              class="absolute top-3 left-3 z-10 w-8 h-8 rounded-full bg-white/90 text-[#141413] flex items-center justify-center border border-[#E7E4DD]"
            >
              <i data-lucide="heart" class="w-4 h-4"></i>
            </button>
          </div>

          <!-- Optional Product Video Section -->
          <div id="detail-video-container" class="hidden rounded-2xl overflow-hidden border border-[#E7E4DD] bg-black">
            <video id="detail-video-player" controls playsinline preload="metadata" class="w-full max-h-48 object-cover"></video>
          </div>

          <div>
            <div class="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
              <span id="detail-category" class="text-[#C85A32]">Tops</span>
              <span id="detail-stock-badge" class="text-[#166534] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full"></span>
            </div>
            <h3 id="detail-title" class="font-editorial text-2xl font-bold text-[#141413] mt-0.5 leading-snug"></h3>
            <div class="flex items-baseline gap-2.5 mt-1 flex-wrap">
              <span id="detail-price" class="text-xl font-extrabold text-[#141413]">₹0</span>
              <span id="detail-mrp" class="text-xs text-[#8E8980] line-through">₹0</span>
              <span id="detail-discount-pill" class="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C85A32]/15 text-[#C85A32]"></span>
            </div>
          </div>

          <!-- Indian Size Selector (XL, L, S, M) -->
          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-[#141413]">Indian Size (XL / L / S / M)</span>
              <span id="detail-selected-size-label" class="font-semibold text-[#6E6960]">M</span>
            </div>
            <div id="detail-size-options" class="grid grid-cols-4 gap-2"></div>
          </div>

          <!-- Indian Size Chart Breakdown -->
          <div class="p-3 rounded-2xl bg-white border border-[#E7E4DD] space-y-2">
            <div class="flex items-center justify-between">
              <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A756D]">Indian Size Chart (XL, L, S, M)</p>
              <span id="detail-size-stock-hint" class="text-[10px] font-bold text-[#C85A32]"></span>
            </div>
            <div id="detail-indian-size-table" class="grid grid-cols-2 gap-1.5 text-[11px]"></div>
          </div>

          <div class="space-y-1.5">
            <div class="flex items-center justify-between text-xs">
              <span class="font-bold text-[#141413]">Colorway</span>
              <span id="detail-selected-color-label" class="font-semibold text-[#6E6960]"></span>
            </div>
            <div id="detail-color-swatches" class="flex items-center gap-2.5"></div>
          </div>

          <div class="p-3.5 rounded-2xl bg-white border border-[#E7E4DD] space-y-1">
            <p class="text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A756D]">Fabric &amp; Fit Notes</p>
            <p id="detail-notes" class="text-xs text-[#3C3934] leading-relaxed"></p>
          </div>

          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button
              id="detail-add-bag-btn"
              class="py-3.5 rounded-2xl border-2 border-[#141413] text-[#141413] font-extrabold text-xs active:scale-95 transition"
            >
              Add to Bag
            </button>
            <button
              id="detail-instant-order-btn"
              class="py-3.5 rounded-2xl bg-[#C85A32] hover:bg-[#B24D28] text-white font-extrabold text-xs shadow-md active:scale-95 transition"
            >
              Instant Order
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- SORT & FILTER BOTTOM SHEET -->
    <div
      id="sort-drawer-backdrop"
      onclick="closeFilterSortSheet(event)"
      class="hidden absolute inset-0 z-40 bg-[#141413]/60 backdrop-blur-[2px] flex-col justify-end"
    >
      <div onclick="event.stopPropagation()" class="bg-[#FAF9F6] rounded-t-[28px] p-5 space-y-4 shadow-2xl animate-sheet-rise border-t border-[#E7E4DD]">
        <div class="w-10 h-1 rounded-full bg-[#D5CFC4] mx-auto"></div>
        <div class="flex items-center justify-between">
          <h3 class="font-editorial text-2xl font-bold text-[#141413]">Sort Edit</h3>
          <button onclick="closeFilterSortSheet()" class="text-xs font-bold text-[#6E6960]">Done</button>
        </div>

        <div class="space-y-2">
          <button onclick="applySort('featured', 'Featured')" class="w-full flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E4DD] text-xs font-bold text-[#141413]">
            <span>Featured Curated Picks</span>
            <span class="text-[#C85A32]">●</span>
          </button>
          <button onclick="applySort('price-low', 'Price: Low to High')" class="w-full flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E4DD] text-xs font-bold text-[#141413]">
            <span>Price: Low to High</span>
            <i data-lucide="arrow-up-narrow-wide" class="w-4 h-4 text-[#7A756D]"></i>
          </button>
          <button onclick="applySort('price-high', 'Price: High to Low')" class="w-full flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E4DD] text-xs font-bold text-[#141413]">
            <span>Price: High to Low</span>
            <i data-lucide="arrow-down-wide-narrow" class="w-4 h-4 text-[#7A756D]"></i>
          </button>
          <button onclick="applySort('rating', 'Top Rated')" class="w-full flex items-center justify-between p-3 rounded-xl bg-white border border-[#E7E4DD] text-xs font-bold text-[#141413]">
            <span>Highest Rated</span>
            <i data-lucide="star" class="w-4 h-4 text-[#C85A32]"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- ORDER CONFIRMATION SCREEN OVERLAY -->
    <div
      id="confirmation-modal"
      class="hidden absolute inset-0 z-50 bg-[#141413]/75 backdrop-blur-xs items-center justify-center p-5"
    >
      <div class="bg-[#FAF9F6] rounded-3xl p-6 w-full text-center space-y-4 shadow-2xl border border-[#E7E4DD] animate-sheet-rise">
        <div class="w-14 h-14 rounded-full bg-[#C85A32] text-white flex items-center justify-center mx-auto">
          <i data-lucide="check" class="w-7 h-7 stroke-[2.6]"></i>
        </div>
        <div class="space-y-1">
          <span class="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#C85A32]">STYLE NOW ORDER PLACED</span>
          <h3 class="font-editorial text-2xl font-bold text-[#141413]">Thank You for Your Order</h3>
          <p id="confirmation-details" class="text-xs text-[#5E5950] leading-relaxed pt-1"></p>
        </div>
        <div class="p-3 rounded-2xl bg-white border border-[#E7E4DD] text-xs text-[#5E5950]">
          Order ID: <strong id="confirmation-order-id" class="text-[#141413] font-extrabold"></strong>
        </div>
        <button
          onclick="dismissConfirmation()"
          class="w-full py-3.5 rounded-2xl bg-[#141413] hover:bg-[#C85A32] text-white font-extrabold text-xs transition"
        >
          Back to STYLE now
        </button>
      </div>
    </div>

    <!-- Floating Toast Feedback -->
    <div
      id="toast-banner"
      class="pointer-events-none opacity-0 transition-all duration-200 absolute bottom-20 left-1/2 -translate-x-1/2 z-50 bg-[#141413] text-[#FAF9F6] text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg whitespace-nowrap flex items-center gap-2"
    >
      <span class="w-2 h-2 rounded-full bg-[#C85A32]"></span>
      <span id="toast-message">Updated</span>
    </div>

  </div>

  <script>
    const API_BASE = "https://style-now-backend.onrender.com";
    const CATEGORIES = ["All", "Tops", "Outerwear", "Bottoms", "Accessories", "Footwear"];
    const INDIAN_SIZES_ORDER = ["XL", "L", "S", "M"];

    const DEFAULT_INDIAN_CHART = {
      XL: { label: "XL (IN 42)", chest: "42 in", waist: "36 in", length: "30.0 in" },
      L:  { label: "L (IN 40)",  chest: "40 in", waist: "34 in", length: "29.0 in" },
      S:  { label: "S (IN 36)",  chest: "36 in", waist: "30 in", length: "27.0 in" },
      M:  { label: "M (IN 38)",  chest: "38 in", waist: "32 in", length: "28.0 in" }
    };

    const FALLBACK_PRODUCTS = [
      {
        id: "sn-101",
        title: "Relaxed Heavyweight Tee",
        category: "Tops",
        price: 799,
        mrp: 1199,
        discountPercent: 33,
        stockLeft: 18,
        stockBySize: { XL: 3, L: 5, S: 4, M: 6 },
        indianSizeChart: DEFAULT_INDIAN_CHART,
        image: "",
        video: "",
        rating: 4.9,
        badge: "Bestseller",
        sizes: INDIAN_SIZES_ORDER,
        colors: [
          { name: "Oatmeal", hex: "#E4DDD0" },
          { name: "Charcoal", hex: "#2A2927" },
          { name: "Terracotta", hex: "#C85A32" }
        ],
        fabricNotes: "240 GSM combed cotton jersey in Indian standard sizes XL, L, S & M.",
        accentColor: "#C85A32",
        bgTint: "#F3EFE8"
      },
      {
        id: "sn-102",
        title: "Washed Linen Overshirt",
        category: "Outerwear",
        price: 1699,
        mrp: 2499,
        discountPercent: 32,
        stockLeft: 12,
        stockBySize: { XL: 2, L: 3, S: 3, M: 4 },
        indianSizeChart: DEFAULT_INDIAN_CHART,
        image: "",
        video: "",
        rating: 4.8,
        badge: "New Edit",
        sizes: INDIAN_SIZES_ORDER,
        colors: [
          { name: "Sandstone", hex: "#D6C4A5" },
          { name: "Olive Slate", hex: "#5A6351" },
          { name: "Ink Black", hex: "#1B1B1A" }
        ],
        fabricNotes: "Pre-washed breathable linen-cotton blend in Indian standard sizes XL, L, S & M.",
        accentColor: "#5A6351",
        bgTint: "#ECEAE2"
      },
      {
        id: "sn-103",
        title: "Straight-Leg Selvedge Denim",
        category: "Bottoms",
        price: 1899,
        mrp: 2799,
        discountPercent: 32,
        stockLeft: 14,
        stockBySize: { XL: 3, L: 4, S: 3, M: 4 },
        indianSizeChart: DEFAULT_INDIAN_CHART,
        image: "",
        video: "",
        rating: 4.9,
        badge: "Core Fit",
        sizes: INDIAN_SIZES_ORDER,
        colors: [
          { name: "Vintage Indigo", hex: "#354A63" },
          { name: "Faded Charcoal", hex: "#4A4845" }
        ],
        fabricNotes: "Mid-rise straight leg cut from 12.5 oz denim in Indian standard sizes XL, L, S & M.",
        accentColor: "#354A63",
        bgTint: "#E7EAEF"
      },
      {
        id: "sn-104",
        title: "Structured Canvas Tote",
        category: "Accessories",
        price: 999,
        mrp: 1499,
        discountPercent: 33,
        stockLeft: 20,
        stockBySize: { XL: 5, L: 5, S: 5, M: 5 },
        indianSizeChart: DEFAULT_INDIAN_CHART,
        image: "",
        video: "",
        rating: 4.8,
        badge: "Everyday",
        sizes: INDIAN_SIZES_ORDER,
        colors: [
          { name: "Warm Ivory", hex: "#EFECE4" },
          { name: "Espresso", hex: "#4A3525" },
          { name: "Terracotta", hex: "#C85A32" }
        ],
        fabricNotes: "Heavyweight duck canvas tote with reinforced web handles and inner slip pocket.",
        accentColor: "#C85A32",
        bgTint: "#F5EFEA"
      }
    ];

    let PRODUCTS = [...FALLBACK_PRODUCTS];

    function normalizeProduct(raw, index = 0) {
      const template = FALLBACK_PRODUCTS[index % FALLBACK_PRODUCTS.length];
      const title = raw.title || raw.name || "Curated Piece";
      const category = CATEGORIES.includes(raw.category) ? raw.category : template.category;
      const price = Number(raw.price) || template.price;
      const mrp = Number(raw.mrp) || Math.round(price * 1.35) || price;
      const discountPercent =
        raw.discountPercent !== undefined && Number(raw.discountPercent) > 0
          ? Number(raw.discountPercent)
          : mrp > price
          ? Math.round(((mrp - price) / mrp) * 100)
          : 0;

      const sb = raw.stockBySize || template.stockBySize;
      const stockBySize = {
        XL: Number(sb.XL ?? 0),
        L: Number(sb.L ?? 0),
        S: Number(sb.S ?? 0),
        M: Number(sb.M ?? 0)
      };
      const sumSizes = stockBySize.XL + stockBySize.L + stockBySize.S + stockBySize.M;
      const stockLeft = raw.stockLeft !== undefined ? Number(raw.stockLeft) : sumSizes;

      const mergedChart = {};
      for (const sz of INDIAN_SIZES_ORDER) {
        const base = DEFAULT_INDIAN_CHART[sz];
        const custom = (raw.indianSizeChart && raw.indianSizeChart[sz]) || {};
        mergedChart[sz] = {
          label: custom.label || base.label,
          chest: custom.chest || base.chest,
          waist: custom.waist || base.waist,
          length: custom.length || base.length
        };
      }

      return {
        id: String(raw.id || `sn-${101 + index}`),
        title,
        category,
        price,
        mrp,
        discountPercent,
        stockLeft,
        stockBySize,
        indianSizeChart: mergedChart,
        image: raw.image || "",
        video: raw.video || "",
        rating: Number(raw.rating) || 4.8,
        badge: raw.badge || "Curated",
        sizes: INDIAN_SIZES_ORDER,
        colors: Array.isArray(raw.colors) && raw.colors.length ? raw.colors : template.colors,
        fabricNotes: raw.fabricNotes || raw.description || template.fabricNotes,
        accentColor: raw.accentColor || template.accentColor,
        bgTint: raw.bgTint || template.bgTint
      };
    }

    async function loadProductsFromApi() {
      try {
        const res = await fetch(`${API_BASE}/api/products`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data.products) && data.products.length > 0) {
          PRODUCTS = data.products.map((p, idx) => normalizeProduct(p, idx));
          renderAll();
        }
      } catch (err) {
        console.warn("Using fallback products catalog:", err);
      }
    }

    function renderProductMedia(product, sizeClass = "w-24 h-24") {
      if (product.image) {
        return `<img src="${product.image}" alt="${product.title}" class="w-full h-full object-cover" />`;
      }
      if (product.category === "Outerwear") {
        return `
          <svg class="${sizeClass}" viewBox="0 0 120 120" fill="none">
            <path d="M35 24L50 18L60 32L70 18L85 24L101 46L87 57L79 46V97H41V46L33 57L19 46L35 24Z" fill="${product.colors[0].hex}" stroke="#141413" stroke-width="2.4" stroke-linejoin="round"/>
            <line x1="60" y1="32" x2="60" y2="97" stroke="#141413" stroke-width="2"/>
          </svg>
        `;
      }
      if (product.category === "Bottoms") {
        return `
          <svg class="${sizeClass}" viewBox="0 0 120 120" fill="none">
            <path d="M36 22H84L90 98H65L60 54L55 98H30L36 22Z" fill="${product.colors[0].hex}" stroke="#141413" stroke-width="2.4" stroke-linejoin="round"/>
            <line x1="60" y1="22" x2="60" y2="54" stroke="#141413" stroke-width="2"/>
          </svg>
        `;
      }
      if (product.category === "Accessories") {
        return `
          <svg class="${sizeClass}" viewBox="0 0 120 120" fill="none">
            <path d="M44 44V32C44 23.1634 51.1634 16 60 16C68.8366 16 76 23.1634 76 32V44" stroke="#141413" stroke-width="2.4" stroke-linecap="round"/>
            <rect x="26" y="42" width="68" height="54" rx="8" fill="${product.colors[0].hex}" stroke="#141413" stroke-width="2.4"/>
          </svg>
        `;
      }
      return `
        <svg class="${sizeClass}" viewBox="0 0 120 120" fill="none">
          <path d="M36 26L48 20C52 25 68 25 72 20L84 26L100 44L87 56L78 46V96H42V46L33 56L20 44L36 26Z" fill="${product.colors[0].hex}" stroke="#141413" stroke-width="2.4" stroke-linejoin="round"/>
          <path d="M48 20C52 27 68 27 72 20" stroke="${product.accentColor}" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      `;
    }

    const STORAGE_KEY = "style_now_store_state_v1";

    let appState = {
      activeTab: "home",
      selectedCategory: "All",
      sortBy: "featured",
      searchQuery: "",
      savedIds: ["sn-101"],
      bag: [],
      promoApplied: false
    };

    function loadPersistedState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          appState = {
            ...appState,
            savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : appState.savedIds,
            bag: Array.isArray(parsed.bag) ? parsed.bag : [],
            promoApplied: Boolean(parsed.promoApplied)
          };
        }
      } catch (err) {
        console.warn("Storage load skipped:", err);
      }
    }

    function persistState() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            savedIds: appState.savedIds,
            bag: appState.bag,
            promoApplied: appState.promoApplied
          })
        );
      } catch (err) {
        console.warn("Storage save skipped:", err);
      }
    }

    function switchTab(tabName) {
      appState.activeTab = tabName;
      const tabs = ["home", "explore", "saved", "bag"];

      tabs.forEach((t) => {
        const viewEl = document.getElementById(`view-${t}`);
        const btnEl = document.getElementById(`nav-btn-${t}`);
        const labelEl = btnEl.querySelector("span:last-child");

        if (t === tabName) {
          viewEl.classList.remove("hidden");
          btnEl.classList.remove("text-[#8A847A]");
          btnEl.classList.add("text-[#141413]");
          labelEl.classList.remove("font-semibold");
          labelEl.classList.add("font-extrabold");
        } else {
          viewEl.classList.add("hidden");
          btnEl.classList.add("text-[#8A847A]");
          btnEl.classList.remove("text-[#141413]");
          labelEl.classList.remove("font-extrabold");
          labelEl.classList.add("font-semibold");
        }
      });

      document.getElementById("main-scroll-view").scrollTo({ top: 0, behavior: "smooth" });
      renderAll();
    }

    function getFilteredProducts() {
      const query = appState.searchQuery.toLowerCase().trim();
      let list = PRODUCTS.filter((item) => {
        const matchesCat = appState.selectedCategory === "All" || item.category === appState.selectedCategory;
        const matchesSearch =
          !query ||
          item.title.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.fabricNotes.toLowerCase().includes(query);
        return matchesCat && matchesSearch;
      });

      if (appState.sortBy === "price-low") list = [...list].sort((a, b) => a.price - b.price);
      else if (appState.sortBy === "price-high") list = [...list].sort((a, b) => b.price - a.price);
      else if (appState.sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

      return list;
    }

    function renderCategoryChips() {
      const container = document.getElementById("category-chips-container");
      container.innerHTML = CATEGORIES.map((cat) => {
        const isActive = appState.selectedCategory === cat;
        return `
          <button
            onclick="selectCategory('${cat}')"
            class="shrink-0 px-3.5 py-2 rounded-full text-xs font-bold transition active:scale-95 ${
              isActive
                ? "bg-[#141413] text-[#FAF9F6]"
                : "bg-white text-[#4A463F] border border-[#E7E4DD] hover:border-[#141413]"
            }"
          >
            ${cat}
          </button>
        `;
      }).join("");
    }

    function selectCategory(category) {
      appState.selectedCategory = category;
      if (appState.activeTab !== "home") switchTab("home");
      else renderAll();
    }

    function buildProductCard(product) {
      const isSaved = appState.savedIds.includes(product.id);
      const discText = product.discountPercent > 0 ? `${product.discountPercent}% OFF` : product.category;
      const stockText = product.stockLeft > 0 ? `${product.stockLeft} left` : "Out of stock";

      return `
        <article
          onclick="openDetailSheet('${product.id}')"
          class="bg-white rounded-2xl border border-[#E7E4DD] overflow-hidden flex flex-col cursor-pointer active:scale-[0.98] transition"
        >
          <div
            class="relative h-36 flex items-center justify-center border-b border-[#E7E4DD]/70"
            style="background-color: ${product.bgTint}"
          >
            ${renderProductMedia(product, "w-24 h-24")}

            <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-white/95 border border-[#E7E4DD] text-[9.5px] font-extrabold uppercase tracking-wider text-[#C85A32]">
              ${discText}
            </span>

            <button
              onclick="event.stopPropagation(); toggleSaved('${product.id}')"
              aria-label="Save ${product.title}"
              class="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/95 border border-[#E7E4DD] flex items-center justify-center transition ${
                isSaved ? "text-[#C85A32]" : "text-[#8A847A]"
              }"
            >
              <svg class="w-3.5 h-3.5 ${isSaved ? "fill-[#C85A32]" : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>

            <div class="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-1">
              <span class="text-[9.5px] font-bold text-[#141413] bg-white/95 px-2 py-0.5 rounded-full border border-[#E7E4DD]">
                ${stockText}
              </span>
              <span class="text-[9.5px] font-bold text-[#5E5950] bg-white/95 px-2 py-0.5 rounded-full border border-[#E7E4DD]">
                XL·L·S·M
              </span>
            </div>
          </div>

          <div class="p-3 flex-1 flex flex-col justify-between space-y-2">
            <div>
              <h3 class="text-xs font-bold text-[#141413] leading-snug line-clamp-2">
                ${product.title}
              </h3>
            </div>

            <div class="flex items-center justify-between pt-1">
              <div class="flex items-baseline gap-1.5">
                <span class="text-sm font-extrabold text-[#141413]">₹${product.price.toLocaleString("en-IN")}</span>
                ${product.mrp > product.price ? `<span class="text-[10px] text-[#9A948A] line-through">₹${product.mrp.toLocaleString("en-IN")}</span>` : ""}
              </div>

              <button
                onclick="event.stopPropagation(); quickAddToBag('${product.id}')"
                aria-label="Quick add ${product.title} to bag"
                class="w-7 h-7 rounded-xl bg-[#141413] hover:bg-[#C85A32] text-white active:scale-90 flex items-center justify-center transition"
              >
                <i data-lucide="plus" class="w-3.5 h-3.5 stroke-[2.5]"></i>
              </button>
            </div>
          </div>
        </article>
      `;
    }

    function renderHomeGrid() {
      const grid = document.getElementById("product-grid");
      const filtered = getFilteredProducts();

      if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="col-span-2 bg-white rounded-2xl border border-[#E7E4DD] p-7 text-center space-y-2">
            <p class="font-editorial text-xl font-bold text-[#141413]">No matching pieces</p>
            <p class="text-xs text-[#6E6960]">Try clearing your search or choosing another category.</p>
            <button
              onclick="appState.searchQuery=''; appState.selectedCategory='All'; document.getElementById('live-search-input').value=''; renderAll();"
              class="mt-1 px-4 py-2 rounded-xl bg-[#141413] text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        `;
        return;
      }

      grid.innerHTML = filtered.map(buildProductCard).join("");
    }

    function renderExploreTab() {
      const grid = document.getElementById("explore-categories-grid");
      const catsOnly = CATEGORIES.filter((c) => c !== "All");

      grid.innerHTML = catsOnly
        .map((cat) => {
          const sample = PRODUCTS.find((p) => p.category === cat) || PRODUCTS[0];
          const count = PRODUCTS.filter((p) => p.category === cat).length;
          return `
            <div
              onclick="selectCategory('${cat}')"
              class="rounded-2xl bg-white border border-[#E7E4DD] p-3.5 flex flex-col justify-between cursor-pointer active:scale-[0.98] transition"
            >
              <div class="h-24 rounded-xl flex items-center justify-center mb-3 overflow-hidden" style="background-color: ${sample.bgTint}">
                ${renderProductMedia(sample, "w-16 h-16")}
              </div>
              <div>
                <h3 class="font-editorial text-xl font-bold text-[#141413] leading-none">${cat}</h3>
                <p class="text-[11px] font-semibold text-[#C85A32] mt-1">${count} Curated ${count === 1 ? "Piece" : "Pieces"}</p>
              </div>
            </div>
          `;
        })
        .join("");
    }

    function renderSavedTab() {
      const grid = document.getElementById("saved-grid");
      const badge = document.getElementById("saved-count-badge");
      const savedProducts = PRODUCTS.filter((p) => appState.savedIds.includes(p.id));
      badge.textContent = `${savedProducts.length} Saved`;

      if (savedProducts.length === 0) {
        grid.innerHTML = `
          <div class="col-span-2 bg-white rounded-2xl border border-[#E7E4DD] p-8 text-center space-y-2">
            <p class="font-editorial text-2xl font-bold text-[#141413]">Nothing Saved Yet</p>
            <p class="text-xs text-[#6E6960]">Tap the heart icon on any piece to keep it in your STYLE now edit.</p>
            <button
              onclick="switchTab('home')"
              class="mt-2 px-4 py-2 rounded-xl bg-[#C85A32] text-white text-xs font-bold"
            >
              Explore Storefront
            </button>
          </div>
        `;
        return;
      }

      grid.innerHTML = savedProducts.map(buildProductCard).join("");
    }

    function toggleSearchBar() {
      const drawer = document.getElementById("search-drawer");
      drawer.classList.toggle("hidden");
      if (!drawer.classList.contains("hidden")) document.getElementById("live-search-input").focus();
    }

    function handleSearchInput() {
      appState.searchQuery = document.getElementById("live-search-input").value;
      if (appState.activeTab !== "home") switchTab("home");
      else {
        renderHomeGrid();
        lucide.createIcons();
      }
    }

    function clearSearchInput() {
      appState.searchQuery = "";
      document.getElementById("live-search-input").value = "";
      renderHomeGrid();
      lucide.createIcons();
    }

    function openFilterSortSheet() {
      const backdrop = document.getElementById("sort-drawer-backdrop");
      backdrop.classList.remove("hidden");
      backdrop.classList.add("flex");
      lucide.createIcons();
    }

    function closeFilterSortSheet(event) {
      if (!event || event.target.id === "sort-drawer-backdrop") {
        const backdrop = document.getElementById("sort-drawer-backdrop");
        backdrop.classList.add("hidden");
        backdrop.classList.remove("flex");
      }
    }

    function applySort(sortKey, labelText) {
      appState.sortBy = sortKey;
      document.getElementById("current-sort-pill").textContent = labelText;
      closeFilterSortSheet();
      renderHomeGrid();
      lucide.createIcons();
      showToast(`Sorted by ${labelText}`);
    }

    function toggleSaved(productId) {
      const idx = appState.savedIds.indexOf(productId);
      if (idx === -1) {
        appState.savedIds.push(productId);
        showToast("Saved to STYLE now wishlist");
      } else {
        appState.savedIds.splice(idx, 1);
        showToast("Removed from saved items");
      }
      persistState();
      renderAll();
      if (activeDetailProductId === productId) syncDetailWishlistButton(productId);
    }

    let activeDetailProductId = null;
    let activeDetailSize = "M";
    let activeDetailColor = null;

    function openDetailSheet(productId) {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;

      activeDetailProductId = product.id;
      activeDetailSize = "M";
      activeDetailColor = product.colors[0].name;

      const visualBox = document.getElementById("detail-visual-box");
      visualBox.style.backgroundColor = product.bgTint;
      const closeBtnHtml = visualBox.children[0] ? visualBox.children[0].outerHTML : "";
      const wishBtnHtml = visualBox.children[1] ? visualBox.children[1].outerHTML : "";
      visualBox.innerHTML = `${renderProductMedia(product, "w-28 h-28")}${closeBtnHtml}${wishBtnHtml}`;

      const videoContainer = document.getElementById("detail-video-container");
      const videoPlayer = document.getElementById("detail-video-player");
      if (product.video) {
        videoPlayer.src = product.video;
        videoContainer.classList.remove("hidden");
      } else {
        videoPlayer.pause();
        videoPlayer.removeAttribute("src");
        videoContainer.classList.add("hidden");
      }

      document.getElementById("detail-category").textContent = product.category;
      document.getElementById("detail-stock-badge").textContent =
        product.stockLeft > 0 ? `${product.stockLeft} Total Left` : "Sold Out";
      document.getElementById("detail-title").textContent = product.title;
      document.getElementById("detail-price").textContent = `₹${product.price.toLocaleString("en-IN")}`;
      document.getElementById("detail-mrp").textContent =
        product.mrp > product.price ? `₹${product.mrp.toLocaleString("en-IN")}` : "";
      document.getElementById("detail-discount-pill").textContent =
        product.discountPercent > 0 ? `${product.discountPercent}% OFF` : "STANDARD PRICE";
      document.getElementById("detail-notes").textContent = product.fabricNotes;

      renderDetailSizes(product);
      renderIndianSizeChart(product);
      renderDetailColors(product);
      syncDetailWishlistButton(product.id);

      document.getElementById("detail-add-bag-btn").onclick = () => {
        addToBag(product.id, activeDetailSize, activeDetailColor, false);
        closeDetailSheet();
      };

      document.getElementById("detail-instant-order-btn").onclick = () => {
        addToBag(product.id, activeDetailSize, activeDetailColor, true);
        closeDetailSheet();
      };

      const backdrop = document.getElementById("detail-sheet-backdrop");
      backdrop.classList.remove("hidden");
      backdrop.classList.add("flex");
      lucide.createIcons();
    }

    function renderDetailSizes(product) {
      const sizeQty = Number(product.stockBySize?.[activeDetailSize] ?? 0);
      document.getElementById("detail-selected-size-label").textContent =
        `${activeDetailSize} (${sizeQty} left)`;

      const container = document.getElementById("detail-size-options");
      container.innerHTML = INDIAN_SIZES_ORDER.map((sz) => {
        const active = sz === activeDetailSize;
        const left = Number(product.stockBySize?.[sz] ?? 0);
        return `
          <button
            onclick="selectDetailSize('${sz}')"
            class="py-2 px-2 rounded-xl text-xs font-extrabold border transition active:scale-95 flex flex-col items-center ${
              active
                ? "bg-[#141413] text-white border-[#141413]"
                : "bg-white text-[#141413] border-[#E7E4DD] hover:border-[#141413]"
            }"
          >
            <span>${sz}</span>
            <span class="text-[9px] font-semibold ${active ? "text-[#E88B68]" : "text-[#7A756D]"}">${left} left</span>
          </button>
        `;
      }).join("");
    }

    function renderIndianSizeChart(product) {
      const sizeQty = Number(product.stockBySize?.[activeDetailSize] ?? 0);
      document.getElementById("detail-size-stock-hint").textContent =
        `${activeDetailSize}: ${sizeQty} left`;

      const tableEl = document.getElementById("detail-indian-size-table");
      tableEl.innerHTML = INDIAN_SIZES_ORDER.map((sz) => {
        const spec = product.indianSizeChart?.[sz] || DEFAULT_INDIAN_CHART[sz];
        const left = Number(product.stockBySize?.[sz] ?? 0);
        const isSel = sz === activeDetailSize;
        return `
          <div class="p-2 rounded-xl border ${isSel ? "border-[#C85A32] bg-[#C85A32]/5" : "border-[#E7E4DD] bg-[#FAF9F6]"}">
            <div class="font-extrabold text-[#141413] flex justify-between">
              <span>${spec.label}</span>
              <span class="text-[#C85A32]">${left} left</span>
            </div>
            <div class="text-[10px] text-[#5E5950] mt-0.5">
              Chest ${spec.chest} • Waist ${spec.waist} • Len ${spec.length}
            </div>
          </div>
        `;
      }).join("");
    }

    function selectDetailSize(sz) {
      activeDetailSize = sz;
      const product = PRODUCTS.find((p) => p.id === activeDetailProductId);
      if (product) {
        renderDetailSizes(product);
        renderIndianSizeChart(product);
      }
    }

    function renderDetailColors(product) {
      document.getElementById("detail-selected-color-label").textContent = activeDetailColor;
      const container = document.getElementById("detail-color-swatches");
      container.innerHTML = product.colors
        .map((col) => {
          const active = col.name === activeDetailColor;
          return `
            <button
              onclick="selectDetailColor('${col.name}')"
              aria-label="${col.name}"
              class="w-8 h-8 rounded-full transition ${
                active ? "ring-2 ring-offset-2 ring-[#C85A32] scale-105" : "border border-black/15 opacity-85"
              }"
              style="background-color: ${col.hex}"
            ></button>
          `;
        })
        .join("");
    }

    function selectDetailColor(colorName) {
      activeDetailColor = colorName;
      const product = PRODUCTS.find((p) => p.id === activeDetailProductId);
      if (product) renderDetailColors(product);
    }

    function syncDetailWishlistButton(productId) {
      const btn = document.getElementById("detail-wishlist-btn");
      if (!btn) return;
      const isSaved = appState.savedIds.includes(productId);
      btn.onclick = (e) => {
        e.stopPropagation();
        toggleSaved(productId);
      };
      btn.innerHTML = `
        <svg class="w-4 h-4 ${isSaved ? "fill-[#C85A32] text-[#C85A32]" : "text-[#141413]"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
        </svg>
      `;
    }

    function closeDetailSheet(event) {
      if (!event || event.target.id === "detail-sheet-backdrop") {
        const videoPlayer = document.getElementById("detail-video-player");
        if (videoPlayer) {
          videoPlayer.pause();
          videoPlayer.removeAttribute("src");
        }
        const backdrop = document.getElementById("detail-sheet-backdrop");
        backdrop.classList.add("hidden");
        backdrop.classList.remove("flex");
        activeDetailProductId = null;
      }
    }

    function quickAddToBag(productId) {
      const product = PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      addToBag(product.id, "M", product.colors[0].name, false);
    }

    function addToBag(productId, size, color, navigateToBag = false) {
      const existing = appState.bag.find(
        (item) => item.productId === productId && item.size === size && item.color === color
      );
      if (existing) existing.qty += 1;
      else appState.bag.push({ productId, size, color, qty: 1 });

      persistState();
      updateCounters();
      if (navigateToBag) switchTab("bag");
      else showToast(`Added ${size} to bag`);
    }

    function updateBagItemQty(index, delta) {
      const entry = appState.bag[index];
      if (!entry) return;
      entry.qty += delta;
      if (entry.qty <= 0) appState.bag.splice(index, 1);
      persistState();
      renderBagTab();
      updateCounters();
    }

    function removeBagItem(index) {
      appState.bag.splice(index, 1);
      persistState();
      renderBagTab();
      updateCounters();
      showToast("Item removed");
    }

    function clearBag() {
      appState.bag = [];
      appState.promoApplied = false;
      persistState();
      renderBagTab();
      updateCounters();
    }

    function fillPromoHint() {
      document.getElementById("promo-input").value = "STYLE10";
      applyPromoCode();
    }

    function applyPromoCode() {
      const code = document.getElementById("promo-input").value.trim().toUpperCase();
      const feedback = document.getElementById("promo-feedback");

      if (code === "STYLE10") {
        appState.promoApplied = true;
        persistState();
        feedback.innerHTML = `<span class="text-emerald-700 font-bold">STYLE10 applied — 10% savings unlocked.</span>`;
        recalculateBagTotals();
        showToast("10% discount applied");
      } else {
        appState.promoApplied = false;
        persistState();
        feedback.innerHTML = `<span class="text-[#C85A32] font-bold">Invalid code. Try STYLE10 for 10% off.</span>`;
        recalculateBagTotals();
      }
    }

    function getComputedTotals() {
      const subtotal = appState.bag.reduce((sum, item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        return sum + (prod ? prod.price * item.qty : 0);
      }, 0);
      const discount = appState.promoApplied && subtotal > 0 ? Math.round(subtotal * 0.1) : 0;
      const total = Math.max(0, subtotal - discount);
      return { subtotal, discount, total };
    }

    function recalculateBagTotals() {
      const { subtotal, discount, total } = getComputedTotals();
      document.getElementById("summary-subtotal").textContent = `₹${subtotal.toLocaleString("en-IN")}`;

      const discountRow = document.getElementById("summary-discount-row");
      if (discount > 0) {
        discountRow.classList.remove("hidden");
        discountRow.classList.add("flex");
        document.getElementById("summary-discount").textContent = `-₹${discount.toLocaleString("en-IN")}`;
      } else {
        discountRow.classList.add("hidden");
        discountRow.classList.remove("flex");
      }

      document.getElementById("summary-total").textContent = `₹${total.toLocaleString("en-IN")}`;
      document.getElementById("checkout-submit-total").textContent = `₹${total.toLocaleString("en-IN")}`;
    }

    function renderBagTab() {
      const itemsContainer = document.getElementById("bag-items-container");
      const checkoutPanel = document.getElementById("bag-checkout-panel");
      const clearBtn = document.getElementById("clear-bag-btn");

      if (appState.bag.length === 0) {
        checkoutPanel.classList.add("hidden");
        clearBtn.classList.add("hidden");
        itemsContainer.innerHTML = `
          <div class="bg-white rounded-2xl border border-[#E7E4DD] p-8 text-center space-y-2">
            <p class="font-editorial text-2xl font-bold text-[#141413]">Your Bag is Empty</p>
            <p class="text-xs text-[#6E6960]">Explore tops, outerwear, bottoms, bags, and footwear on STYLE now.</p>
            <button
              onclick="switchTab('home')"
              class="mt-2 px-5 py-2.5 rounded-xl bg-[#141413] text-white text-xs font-bold"
            >
              Browse Edit
            </button>
          </div>
        `;
        return;
      }

      checkoutPanel.classList.remove("hidden");
      clearBtn.classList.remove("hidden");

      const promoInput = document.getElementById("promo-input");
      if (appState.promoApplied && !promoInput.value) promoInput.value = "STYLE10";

      itemsContainer.innerHTML = appState.bag
        .map((item, idx) => {
          const prod = PRODUCTS.find((p) => p.id === item.productId);
          if (!prod) return "";
          return `
            <div class="bg-white p-3 rounded-2xl border border-[#E7E4DD] flex items-center gap-3">
              <div class="w-16 h-16 rounded-xl flex items-center justify-center shrink-0 overflow-hidden" style="background-color: ${prod.bgTint}">
                ${renderProductMedia(prod, "w-12 h-12")}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between gap-2">
                  <h4 class="text-xs font-bold text-[#141413] truncate">${prod.title}</h4>
                  <button
                    onclick="removeBagItem(${idx})"
                    aria-label="Remove item"
                    class="text-[11px] font-semibold text-[#8A847A] hover:text-[#C85A32]"
                  >
                    Remove
                  </button>
                </div>
                <p class="text-[11px] text-[#6E6960] mt-0.5">
                  Indian Size: <strong class="text-[#141413]">${item.size}</strong> • ${item.color}
                </p>
                <div class="flex items-center justify-between mt-2">
                  <span class="text-xs font-extrabold text-[#141413]">₹${(prod.price * item.qty).toLocaleString("en-IN")}</span>
                  <div class="flex items-center gap-2 bg-[#FAF9F6] border border-[#E7E4DD] rounded-lg px-1.5 py-0.5">
                    <button onclick="updateBagItemQty(${idx}, -1)" class="w-5 h-5 flex items-center justify-center font-extrabold text-xs text-[#141413]">-</button>
                    <span class="text-xs font-bold w-4 text-center">${item.qty}</span>
                    <button onclick="updateBagItemQty(${idx}, 1)" class="w-5 h-5 flex items-center justify-center font-extrabold text-xs text-[#141413]">+</button>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join("");

      recalculateBagTotals();
    }

    async function handleCheckoutSubmit(event) {
      event.preventDefault();
      if (appState.bag.length === 0) return;

      const submitBtn = document.getElementById("place-order-btn");
      const name = document.getElementById("customer-name").value.trim();
      const phone = document.getElementById("customer-phone").value.trim();
      const address = document.getElementById("customer-address").value.trim();
      const payment = document.querySelector('input[name="payment-method"]:checked').value;
      const { total } = getComputedTotals();
      const totalLabel = `₹${total.toLocaleString("en-IN")}`;

      const enrichedItems = appState.bag.map((item) => {
        const prod = PRODUCTS.find((p) => p.id === item.productId);
        return {
          productId: item.productId,
          name: prod ? prod.title : item.productId,
          size: item.size,
          color: item.color,
          qty: item.qty,
          price: prod ? prod.price : 0
        };
      });

      let orderId = "SN-" + Math.floor(100000 + Math.random() * 900000);

      try {
        if (submitBtn) submitBtn.disabled = true;
        const res = await fetch(`${API_BASE}/api/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            customer: { name, phone, address, paymentMethod: payment },
            items: enrichedItems,
            promoApplied: appState.promoApplied,
            total
          })
        });
        if (res.ok) {
          const data = await res.json();
          if (data.order && data.order.id) orderId = data.order.id;
        }
      } catch (err) {
        console.warn("Order API fallback used:", err);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }

      document.getElementById("confirmation-order-id").textContent = orderId;
      document.getElementById("confirmation-details").textContent =
        `Confirmed for ${name} (${totalLabel} via ${payment}). Your STYLE now package is being prepared.`;

      appState.bag = [];
      appState.promoApplied = false;
      persistState();
      event.target.reset();
      updateCounters();

      const modal = document.getElementById("confirmation-modal");
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      lucide.createIcons();
    }

    function dismissConfirmation() {
      const modal = document.getElementById("confirmation-modal");
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      switchTab("home");
    }

    function updateCounters() {
      const bagQty = appState.bag.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById("header-bag-count").textContent = bagQty;

      const navBadge = document.getElementById("nav-bag-badge");
      if (bagQty > 0) {
        navBadge.textContent = bagQty;
        navBadge.classList.remove("hidden");
        navBadge.classList.add("flex");
      } else {
        navBadge.classList.add("hidden");
        navBadge.classList.remove("flex");
      }

      const savedDot = document.getElementById("nav-saved-dot");
      if (appState.savedIds.length > 0) savedDot.classList.remove("hidden");
      else savedDot.classList.add("hidden");
    }

    let toastTimer = null;
    function showToast(msg) {
      const banner = document.getElementById("toast-banner");
      document.getElementById("toast-message").textContent = msg;
      banner.classList.remove("opacity-0");
      banner.classList.add("opacity-100");

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        banner.classList.remove("opacity-100");
        banner.classList.add("opacity-0");
      }, 2000);
    }

    function renderAll() {
      updateCounters();
      if (appState.activeTab === "home") {
        renderCategoryChips();
        renderHomeGrid();
      } else if (appState.activeTab === "explore") {
        renderExploreTab();
      } else if (appState.activeTab === "saved") {
        renderSavedTab();
      } else if (appState.activeTab === "bag") {
        renderBagTab();
      }
      lucide.createIcons();
    }

    loadPersistedState();
    renderAll();
    loadProductsFromApi();
  </script>
</body>
</html>