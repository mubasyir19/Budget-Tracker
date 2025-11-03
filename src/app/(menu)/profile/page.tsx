"use client";

import useUser from "@/hooks/useUser";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

export default function ProfilePage() {
  const { user, isLoading: loadingUser, handleEditProfile } = useUser();
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    username: "",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullname: user.fullname || "",
        email: user.email || "",
        username: user.username || "",
      });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await handleEditProfile(formData);

      toast.success("Berhasil simpan perubahan");
    } catch (error) {
      toast.error("Gagal simpan perubahan");
    }
  };

  return (
    <div className="mx-auto max-w-lg">
      <div className="flex items-center justify-start">
        <Link href={`/`} className="flex items-center gap-2">
          <ArrowLeft className="size-5 text-black" />
          <p className="font-regular text-end text-sm text-black">
            Kembali Ke Beranda
          </p>
        </Link>
      </div>
      <form onSubmit={handleSave} className="mt-8 flex flex-col gap-3">
        <div id="group-input">
          <label htmlFor="" className="text-base font-medium text-black">
            Nama Lengkap
          </label>
          <input
            type="text"
            placeholder="Jhon Doe"
            name="fullname"
            id="fullname"
            disabled={loadingUser}
            value={formData.fullname}
            onChange={handleChange}
            className="mt-1.5 w-full border-b border-gray-300 py-1.5 text-black duration-100 placeholder:text-gray-400 focus:border-green-500 focus:outline-none"
          />
        </div>
        <div id="group-input">
          <label htmlFor="" className="text-base font-medium text-black">
            Email
          </label>
          <input
            type="email"
            placeholder="jhon.doe@mail.com"
            name="email"
            id="email"
            disabled={loadingUser}
            value={formData.email}
            onChange={handleChange}
            className="mt-1.5 w-full border-b border-gray-300 py-1.5 text-black duration-100 placeholder:text-gray-400 focus:border-green-500 focus:outline-none"
          />
        </div>
        <div id="group-input">
          <label htmlFor="" className="text-base font-medium text-black">
            Username
          </label>
          <input
            type="text"
            placeholder="jhon_doe"
            name="username"
            id="username"
            disabled={loadingUser}
            value={formData.username}
            onChange={handleChange}
            className="mt-1.5 w-full border-b border-gray-300 py-1.5 text-black duration-100 placeholder:text-gray-400 focus:border-green-500 focus:outline-none"
          />
        </div>
        <div className="flex items-center justify-end">
          <Link href={`#`}>
            <p className="text-end text-sm font-medium text-red-500">
              Ganti Password?
            </p>
          </Link>
        </div>
        <div className="">
          <button
            type="submit"
            disabled={loadingUser}
            className="w-full cursor-pointer rounded-md bg-green-500 py-2 text-center text-sm font-semibold text-white duration-200 hover:bg-green-500/80 lg:text-base"
          >
            {loadingUser ? "loading..." : "Simpan Perubahan"}
          </button>
        </div>
      </form>
    </div>
  );
}
