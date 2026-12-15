import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays, CheckCircle2, CircleDot, Clock3 } from "lucide-react";

const stageLabels = {
  applied: "Applied",
  screening: "Viewed",
  interview: "Interview",
  offer: "Offer",
  hired: "Hired",
  rejected: "Rejected",
};

const statusStyles = {
  applied: "bg-blue-50 text-blue-700",
  screening: "bg-indigo-50 text-indigo-700",
  interview: "bg-amber-50 text-amber-700",
  offer: "bg-emerald-50 text-emerald-700",
  hired: "bg-emerald-50 text-emerald-700",
  rejected: "bg-red-50 text-red-700",
};

const stageIcons = {
  applied: CircleDot,
  screening: Clock3,
  interview: CalendarDays,
  offer: CheckCircle2,
  hired: CheckCircle2,
  rejected: CircleDot,
};

export const ApplicationJobTable = () => {
  const { appliedJobs: allAppliedJobs, appliedJobsLoading } = useSelector((store) => store.Application);

  if (appliedJobsLoading && !allAppliedJobs.length) {
    return <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
      {[1, 2, 3].map((item) => <div key={item} className="h-12 animate-pulse rounded-xl bg-slate-100" />)}
    </div>;
  }

  if (!allAppliedJobs?.length) {
    return <div className="rounded-2xl border border-dashed border-orange-200 bg-orange-50/60 p-10 text-center">
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-orange-500 shadow-sm"><BriefcaseBusiness size={22} /></div>
      <p className="mt-4 font-bold text-slate-950">Your next opportunity starts here</p>
      <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">Save roles you like and apply when you find the right fit. We’ll keep every update in one place.</p>
      <Link to="/browse" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600">
        Browse jobs <ArrowUpRight size={16} />
      </Link>
    </div>;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200">
      <table className="min-w-full divide-y divide-slate-200 bg-white text-sm">
        <thead className="bg-slate-50/80 text-left text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Job</th>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Pipeline</th>
            <th className="px-4 py-3 text-right">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {allAppliedJobs.map((application) => {
            const stage = application.interviewStage || (application.status === "rejected" ? "rejected" : "applied");
            const job = application.job || {};

            const StageIcon = stageIcons[stage] || CircleDot;
            return (
              <tr key={application._id} className="group transition hover:bg-orange-50/30">
                <td className="whitespace-nowrap px-4 py-5 text-slate-500">
                  {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : "N/A"}
                </td>
                <td className="px-4 py-5">
                  <Link to={`/description/${job._id}`} className="font-bold text-slate-950 transition group-hover:text-orange-600">
                    {job.title || "Job unavailable"}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500">View role details <ArrowUpRight className="ml-1 inline" size={12} /></p>
                </td>
                <td className="px-4 py-5 text-slate-600">{job.company?.name || "Company"}</td>
                <td className="px-4 py-5">
                  <div className="flex min-w-[220px] items-center gap-1">
                    {["applied", "screening", "interview", "hired"].map((step) => {
                      const steps = ["applied", "screening", "interview", "hired"];
                      const active = steps.indexOf(stage) >= steps.indexOf(step) && stage !== "rejected";
                      return <span key={step} className={`h-2 flex-1 rounded-full ${active ? "bg-blue-600" : "bg-slate-200"}`} />;
                    })}
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500"><StageIcon size={13} className="text-orange-500" /> {stageLabels[stage] || "Applied"}</span>
                </td>
                <td className="px-4 py-5 text-right">
                  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${statusStyles[stage] || statusStyles.applied}`}>
                    {stageLabels[stage] || application.status || "Applied"}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicationJobTable;
