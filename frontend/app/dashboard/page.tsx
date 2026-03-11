"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardIndex() {
    const router = useRouter();

    useEffect(() => {
        const role = localStorage.getItem("user_role");
        if (role === "COMPANY") {
            router.push("/dashboard/company");
        } else if (role === "ADMIN") {
            router.push("/dashboard/admin");
        } else {
            router.push("/dashboard/user");
        }
    }, [router]);

    return null;
}
