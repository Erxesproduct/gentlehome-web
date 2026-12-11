"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogOut, Package, Save, User } from "lucide-react";
import { DELIVERY_ZONES } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type { CustomerProfile } from "@/lib/types";

function AccountForm({
  initialProfile,
  onSave,
}: {
  initialProfile: CustomerProfile;
  onSave: (profile: CustomerProfile) => void;
}) {
  const [profile, setProfile] = useState<CustomerProfile>(initialProfile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(profile);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-[#231F1D]">Овог нэр *</span>
          <input
            type="text"
            required
            value={profile.fullName}
            onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
            placeholder="Жишээ: Б.Уянга"
            className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-[#231F1D]">Утасны дугаар *</span>
          <input
            type="tel"
            required
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            placeholder="89110022"
            className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-medium text-[#231F1D]">Имэйл</span>
          <input
            type="email"
            value={profile.email}
            onChange={(e) => setProfile({ ...profile, email: e.target.value })}
            placeholder="name@example.com"
            className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
          />
        </label>
        <label className="block">
          <span className="text-xs font-medium text-[#231F1D]">Дүүрэг / Аймаг</span>
          <select
            value={profile.district}
            onChange={(e) => setProfile({ ...profile, district: e.target.value })}
            className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
          >
            {DELIVERY_ZONES.flatMap((z) => z.districts).map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-medium text-[#231F1D]">Хүргэлтийн хаяг</span>
        <textarea
          rows={3}
          value={profile.addressLine}
          onChange={(e) => setProfile({ ...profile, addressLine: e.target.value })}
          placeholder="Хороо, хотхон, байр, орц, тоот..."
          className="mt-1 w-full border border-[#E8E0D5] bg-[#F9F6F1] px-3.5 py-2.5 text-base sm:text-sm"
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center gap-2 bg-[#231F1D] px-6 py-3 text-xs font-medium uppercase tracking-widest text-white hover:bg-[#A98C6D]"
      >
        <Save className="h-4 w-4" /> Мэдээлэл хадгалах
      </button>
    </form>
  );
}

export default function AccountPage() {
  const { account, orders, wishlist, saveAccount, signOutAccount, hydrated } = useStore();

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#231F1D] p-6 text-white sm:p-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#DFCBB3]">
            <User className="h-3.5 w-3.5" /> Хэрэглэгчийн булан
          </span>
          <h1 className="mt-2 font-serif text-3xl">
            {account.profile.fullName ? `Сайн байна уу, ${account.profile.fullName}` : "Миний бүртгэл"}
          </h1>
        </div>
        {account.signedIn && (
          <button
            type="button"
            onClick={signOutAccount}
            className="inline-flex items-center gap-2 border border-white/30 px-4 py-2 text-xs uppercase tracking-widest text-white"
          >
            <LogOut className="h-4 w-4" /> Гарах
          </button>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="border border-[#E8E0D5] bg-white p-6 lg:col-span-8">
          <h2 className="font-serif text-2xl text-[#231F1D]">Хүргэлтийн хаяг & Холбоо барих</h2>
          <div className="mt-5">
            {hydrated ? (
              <AccountForm
                key={`${account.signedIn}-${account.profile.phone}-${account.profile.fullName}`}
                initialProfile={account.profile}
                onSave={(profile) => saveAccount({ signedIn: true, profile })}
              />
            ) : (
              <p className="text-sm text-[#786D63]">Ачаалж байна...</p>
            )}
          </div>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <Link href="/orders" className="arch-card block bg-white p-5">
            <Package className="h-5 w-5 text-[#A98C6D]" />
            <p className="mt-2 font-serif text-3xl text-[#231F1D]">{orders.length}</p>
            <p className="text-xs text-[#786D63]">Нийт захиалга →</p>
          </Link>

          <Link href="/wishlist" className="arch-card block bg-white p-5">
            <p className="text-xs text-[#A98C6D]">✦</p>
            <p className="mt-1 font-serif text-3xl text-[#231F1D]">{wishlist.length}</p>
            <p className="text-xs text-[#786D63]">Хүслийн жагсаалт →</p>
          </Link>
        </aside>
      </div>
    </div>
  );
}
