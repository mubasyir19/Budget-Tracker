import {
  logoutService,
  profileService,
  updateProfileService,
} from "@/services/user";
import { UserProfile } from "@/types/user";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function useUser() {
  const router = useRouter();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const getProfile = async () => {
    setIsLoading(true);
    try {
      const data = await profileService();
      setUser(data.data);
    } catch (error) {
      setError((error as Error).message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      const logout = await logoutService();
      if (logout.code === "SUCCESS") {
        router.push("/login");
        return logout;
      }
    } catch (error) {
      setError((error as Error).message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditProfile = async (input: Partial<UserProfile>) => {
    setIsLoading(true);
    try {
      const response = await updateProfileService(input);
      if (response.code === "SUCCESS") {
        // Update state user setelah berhasil edit
        setUser((prev) => ({ ...prev, ...input }) as UserProfile);
        return response;
      } else {
        throw new Error(response.message || "Failed to update profile");
      }
    } catch (error) {
      setError((error as Error).message);
      throw error;
    } finally {
      setIsLoading(true);
    }
  };

  useEffect(() => {
    getProfile();
  }, []);

  return {
    user,
    error,
    isLoading,
    getProfile,
    handleEditProfile,
    handleLogout,
  };
}
