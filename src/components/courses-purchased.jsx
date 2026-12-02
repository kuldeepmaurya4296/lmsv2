"use client";
import { Bar, BarChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

export default function CoursesPurchased({
  coursesPurchased
}) {
  // Transform data for the chart
  const data = coursesPurchased.map((entry) => {
    const timeLabel = entry.day || entry.month || entry.year || ""
    const courseData = entry.courses.reduce((acc, course) => {
      acc[course.courseName] = course.totalPurchases
      return acc
    }, {})
    
    return {
      timeLabel,
      ...courseData
    }
  })

  // Get unique course names for the config
  const courseNames = Array.from(new Set(coursesPurchased.flatMap((entry) =>
    entry.courses.map((course) => course.courseName))))

  // Create config object for the chart
  const config = courseNames.reduce((acc, courseName, index) => {
    acc[courseName] = {
      label: courseName,
      color: `hsl(${(index * 360) / courseNames.length}, 70%, 50%)`,
    }
    return acc
  }, {})

  return (
    (<Card className="w-full">
      <CardHeader>
        <CardTitle>Courses Purchased</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={config} className="h-[350px] mt-4">
          <BarChart
            data={data}
            layout="vertical"
            margin={{
              top: 5,
              right: 30,
              left: 100, // Increased left margin for course names
              bottom: 5,
            }}>
            <XAxis type="number" />
            <YAxis
              type="category"
              dataKey="timeLabel"
              width={80}
              tick={{ 
                fontSize: 12,
                textAnchor: 'end',
                transform: 'translate(-10,0)'
              }} />
            <ChartTooltip content={<ChartTooltipContent />} />
            {courseNames.map((courseName) => (
              <Bar
                key={courseName}
                dataKey={courseName}
                fill={`var(--color-${courseName.toLowerCase().replace(/\s+/g, '-')})`}
                radius={[4, 4, 0, 0]}
                stackId="stack" />
            ))}
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>)
  );
}

