import React, { Suspense } from 'react'
import { Badge } from "@/components/ui/badge";
import { getAssignmentCountByCourseId } from '@/utils/Assignment';
import Loader from '../Loader/Loader';
async function AssignmentBadge({courseId}) {
    const AssignmentCount = await getAssignmentCountByCourseId(courseId);

    return (
        <Suspense fallback={<Loader />}>
            <Badge className="bg-green-400 text-white dark:bg-green-900 dark:text-green-400">
            {AssignmentCount} Assignments
            </Badge>
        </Suspense>
    )
}

export default AssignmentBadge