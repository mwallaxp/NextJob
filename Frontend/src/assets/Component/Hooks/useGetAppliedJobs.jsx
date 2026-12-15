import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
    setAllAppliedJobs,
    setAppliedJobsError,
    setAppliedJobsLoading,
} from "../../../redux/ApplicationSlice";
import { getAppliedJobs } from "../../../services/applicationService";

const useGetAppliedJobs = () => {
    const dispatch =useDispatch()
     
    useEffect(() => {
        let isMounted = true;

        const fetchAppliedJobs = async () => {
            dispatch(setAppliedJobsLoading(true));
            try {
                const res = await getAppliedJobs();
                if (isMounted && res.data.success) {
                    dispatch(setAllAppliedJobs(res.data.applications || []));
                }
            } catch (error) {
                if (isMounted) {
                    dispatch(setAppliedJobsError(error.response?.data?.message || "Unable to load applications"));
                    console.error("Failed to load applications", error);
                }
            } finally {
                if (isMounted) dispatch(setAppliedJobsLoading(false));
            }
        };

        fetchAppliedJobs();
        return () => {
            isMounted = false;
        };
    }, [dispatch]);

}

export default useGetAppliedJobs
