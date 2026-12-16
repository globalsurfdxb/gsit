"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Pencil, Plus, Search, Trash2 } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import AdminCustomButton from "@/app/components/common/AdminCustomButton";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import SmartPagination from "../common/testimonials/Pagination";
import { CAREER_STATUS_LABELS, CAREER_STATUS_STYLES, type CareerStatus } from "./types";

type CareerRow = {
  _id: string;
  title: string;
  slug: string;
  jobType: string;
  location: string;
  status: CareerStatus;
  updatedAt: string;
};

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const iconButton =
  "flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700";

const AdminCareersInner = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [careers, setCareers] = useState<CareerRow[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);
  const [status, setStatus] = useState(searchParams.get("status") ?? "all");
  const [searchInput, setSearchInput] = useState(searchParams.get("search") ?? "");
  const [search, setSearch] = useState(searchInput);
  const [loading, setLoading] = useState(true);
  const [refetch, setRefetch] = useState(false);

  // Debounce typing in the search box.
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== search) {
        setSearch(searchInput);
        setPage(1);
      }
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput, search]);

  useEffect(() => {
    const query = new URLSearchParams({ page: String(page), limit: "10" });
    if (status !== "all") query.set("status", status);
    if (search.trim()) query.set("search", search.trim());

    const urlQuery = new URLSearchParams(query);
    urlQuery.delete("limit");
    router.replace(`${pathname}?${urlQuery.toString()}`);

    let cancelled = false;
    fetch(`/api/admin/careers?${query.toString()}`)
      .then(async (response) => {
        const data = await response.json();
        if (cancelled) return;
        if (response.ok) {
          setCareers(data.data ?? []);
          setTotalPages(data.totalPages ?? 1);
        } else {
          toast.error(data.message ?? "Failed to load careers");
        }
      })
      .catch(() => {
        if (!cancelled) toast.error("Failed to load careers");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, status, search, refetch]);

  const updateStatus = async (item: CareerRow, next: CareerStatus) => {
    try {
      const response = await fetch(`/api/admin/careers/${item._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: next }),
      });
      const data = await response.json();
      if (response.ok) {
        toast.success(next === "published" ? "Job published" : "Job unpublished");
        setRefetch((prev) => !prev);
      } else {
        toast.error(data.message ?? "Failed to update status");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (item: CareerRow) => {
    try {
      const response = await fetch(`/api/admin/careers/${item._id}`, { method: "DELETE" });
      const data = await response.json();
      if (response.ok) {
        toast.success(data.message ?? "Job deleted");
        // Step back a page if this deleted the last row on it.
        if (careers.length === 1 && page > 1) setPage(page - 1);
        else setRefetch((prev) => !prev);
      } else {
        toast.error(data.message ?? "Failed to delete job");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete job");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Careers</h1>
          <p className="text-sm text-gray-500">Job openings. Published jobs are listed on the website; closed jobs keep their page but take no applications.</p>
        </div>
        <AdminCustomButton type="button" className="gap-1.5 text-white" onClick={() => router.push("/admin/careers/new")}>
          <Plus className="h-4 w-4" />
          New job
        </AdminCustomButton>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center ">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search title, location, type"
            className="pl-9"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
        </div>
        <div className="w-full sm:w-44">
          <Select
            value={status}
            onValueChange={(value) => {
              setStatus(value);
              setPage(1);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              {(Object.keys(CAREER_STATUS_LABELS) as CareerStatus[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {CAREER_STATUS_LABELS[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <AdminLoader />
      ) : careers.length === 0 ? (
        <div className="rounded-xl bg-white py-10 text-center text-sm text-gray-500 shadow-sm">
          {search || status !== "all" ? "No jobs match these filters." : "No jobs yet — add one to get started."}
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th scope="col" className="px-4 py-3">Title</th>
                <th scope="col" className="px-4 py-3">Location</th>
                <th scope="col" className="px-4 py-3">Job type</th>
                <th scope="col" className="px-4 py-3">Status</th>
                <th scope="col" className="px-4 py-3">Updated</th>
                <th scope="col" className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {careers.map((item) => (
                <tr key={item._id} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <Link href={`/admin/careers/${item._id}`} className="font-medium text-gray-900 hover:text-[#114A9F]">
                      {item.title}
                    </Link>
                    <div className="font-mono text-xs text-gray-400">/{item.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{item.location || "—"}</td>
                  <td className="px-4 py-3 text-gray-500">{item.jobType || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${CAREER_STATUS_STYLES[item.status]}`}>
                      {CAREER_STATUS_LABELS[item.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{formatDate(item.updatedAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      {item.status === "published" ? (
                        <button
                          type="button"
                          title="Unpublish (move to draft)"
                          onClick={() => updateStatus(item, "draft")}
                          className={iconButton}
                        >
                          <EyeOff className="h-4 w-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          title="Publish"
                          onClick={() => updateStatus(item, "published")}
                          className={iconButton}
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      )}
                      <Link href={`/admin/careers/${item._id}`} title="Edit" className={iconButton}>
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <button
                            type="button"
                            title="Delete"
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete &ldquo;{item.title}&rdquo;?</AlertDialogTitle>
                            <AlertDialogDescription>
                              The job will be removed from the admin and the website. This cannot be undone. To
                              stop applications but keep its page, set its status to Closed; to hide it completely,
                              set it to Draft.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel asChild>
                              <AdminCustomButton type="button" dark={false} bgButton="bg-gray-100" className="!text-gray-700">
                                Cancel
                              </AdminCustomButton>
                            </AlertDialogCancel>
                            <AlertDialogAction asChild onClick={() => handleDelete(item)}>
                              <AdminCustomButton type="button" bgButton="bg-red-600" hoverBg="bg-red-700" className="text-white">
                                Delete
                              </AdminCustomButton>
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {careers.length > 0 && <SmartPagination page={page} totalPages={totalPages} setPage={setPage} />}
    </div>
  );
};

const AdminCareers = () => (
  <Suspense fallback={<AdminLoader />}>
    <AdminCareersInner />
  </Suspense>
);

export default AdminCareers;
