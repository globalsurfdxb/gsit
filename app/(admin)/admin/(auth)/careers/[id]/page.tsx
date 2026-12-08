"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import CareerForm, { toFormValues, type CareerFormValues } from "../CareerForm";

const EditCareerPage = () => {
  const params = useParams();
  const id = params.id as string;

  const [values, setValues] = useState<CareerFormValues | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/admin/careers/${id}`)
      .then(async (response) => {
        const data = await response.json();
        if (cancelled) return;
        if (response.ok) setValues(toFormValues(data.data));
        else setError(data.message ?? "Failed to load job");
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load job");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (error) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-xl bg-white py-10 text-sm text-gray-500">
        {error}
        <Link href="/admin/careers" className="font-medium text-[#114A9F] hover:underline">
          Back to careers
        </Link>
      </div>
    );
  }

  if (!values) return <AdminLoader />;

  return <CareerForm id={id} initialValues={values} />;
};

export default EditCareerPage;
