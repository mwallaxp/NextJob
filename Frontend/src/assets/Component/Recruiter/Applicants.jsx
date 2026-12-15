import { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import ApplicantsTable from './ApplicantsTable';
import SEO from '../shared/SEO';
import { ArrowLeft, Users, Search, SlidersHorizontal, BriefcaseBusiness, UserCheck, Clock3 } from 'lucide-react';
import { ROUTES } from '../../../routes/paths';
import { getJobApplicants, updateApplicationReview, updateApplicationStatus } from '../../../services/applicationService';

const Applicants = () => {
  const { id: jobId } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [interviewStage, setInterviewStage] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, currentPage: 1, totalPages: 1 });

  const fetchApplicants = useCallback(async () => {
    try {
      const res = await getJobApplicants(jobId, { search, status, interviewStage, page, limit: 10 });
      if (res.data.success) {
        setJob(res.data.job);
        setMeta({
          total: res.data.total || 0,
          currentPage: res.data.currentPage || 1,
          totalPages: res.data.totalPages || 1,
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load candidates");
      navigate(ROUTES.RECRUITER_JOBS);
    } finally {
      setLoading(false);
    }
  }, [interviewStage, jobId, navigate, page, search, status]);

  useEffect(() => {
    fetchApplicants();
  }, [fetchApplicants]);

  const handleStatusUpdate = async (applicationId, status) => {
    try {
      const res = await updateApplicationStatus(applicationId, status);
      if (res.data.success) {
        toast.success(`Application updated to ${status}`);
        fetchApplicants(); // Refresh list to reflect status changes
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Action failed");
    }
  };

  const handleReviewUpdate = async (applicationId, payload) => {
    try {
      const res = await updateApplicationReview(applicationId, payload);
      if (res.data.success) {
        toast.success("Application review updated");
        fetchApplicants();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Review update failed");
    }
  };

  if (loading) return <div className="space-y-6"><div className="h-32 animate-pulse rounded-3xl bg-slate-200" /><div className="h-16 animate-pulse rounded-2xl bg-slate-200" /><div className="h-72 animate-pulse rounded-3xl bg-slate-200" /></div>;

  return (
    <div className="space-y-7 animate-in fade-in duration-500">
      <SEO title={`Applicants: ${job?.title}`} />
      
      <div className="flex flex-col gap-5 rounded-3xl bg-slate-950 p-6 text-white shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="rounded-xl border border-white/10 bg-white/10 p-2.5 text-white transition hover:bg-orange-500">
            <ArrowLeft size={20} />
          </button>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-orange-300">Candidate pipeline</p>
            <h1 className="mt-1 text-2xl font-black">{job?.title}</h1>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-300"><Users size={14}/> {meta.total} candidates found</p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_180px_180px]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
          <input
          type="text"
          value={search}
          onChange={(event) => {
            setSearch(event.target.value);
            setPage(1);
          }}
          placeholder="Search candidate name, email, phone"
          className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
          />
        </label>
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="accepted">Accepted</option>
          <option value="rejected">Rejected</option>
        </select>
        <select
          value={interviewStage}
          onChange={(event) => {
            setInterviewStage(event.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold outline-none focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
        >
          <option value="">All stages</option>
          <option value="applied">Applied</option>
          <option value="screening">Screening</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="hired">Hired</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-slate-500"><SlidersHorizontal size={14} /> Refine candidates by status or stage</div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[{ label: "Total candidates", value: meta.total, icon: BriefcaseBusiness }, { label: "Current page", value: meta.currentPage, icon: UserCheck }, { label: "Page count", value: meta.totalPages, icon: Clock3 }].map(({ label, value, icon: Icon }) => <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"><Icon size={17} className="text-orange-500" /><p className="mt-3 text-2xl font-black text-slate-950">{value}</p><p className="text-sm text-slate-500">{label}</p></div>)}
      </div>
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <ApplicantsTable 
          applications={job?.applications} 
          onStatusUpdate={handleStatusUpdate} 
          onReviewUpdate={handleReviewUpdate}
        />
      </div>

      <div className="flex items-center justify-between gap-3 text-sm text-slate-500">
        <span>{meta.total} applicants found</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((current) => Math.max(current - 1, 1))}
            className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <span>Page {meta.currentPage} of {meta.totalPages || 1}</span>
          <button
            type="button"
            disabled={page >= meta.totalPages}
            onClick={() => setPage((current) => current + 1)}
            className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Applicants;
