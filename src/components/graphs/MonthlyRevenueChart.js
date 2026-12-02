"use client"
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ResponsiveLine } from "@nivo/line";

function MonthlyRevenueChart() {
  return (
    <Card className=" w-[50vh] md:w-auto bg-gray-900  ">
      <CardHeader>
        <CardTitle className="text-white">
          {" "}
          Paid & Free Users Comarison
        </CardTitle>
        <CardDescription>Total User Count - 15,000</CardDescription>
      </CardHeader>
      <CardContent>
        <LineChart className="aspect-[4/3]" />
      </CardContent>
    </Card>
  );
}

export default MonthlyRevenueChart;

function LineChart(props) {
  return (
    <div {...props}>
      <ResponsiveLine
        data={[
          {
            id: "Desktop",
            data: [
              { x: "Jan", y: 43 },
              { x: "Feb", y: 137 },
              { x: "Mar", y: 61 },
              { x: "Apr", y: 145 },
              { x: "May", y: 26 },
              { x: "Jun", y: 154 },
              { x: "Jul", y: 154 },
              { x: "Aug", y: 154 },
              { x: "Sep", y: 154 },
              { x: "Oct", y: 154 },
              { x: "Nov", y: 154 },
              { x: "Dec", y: 154 },
            ],
          },
          {
            id: "Mobile",
            data: [
              { x: "Jan", y: 43 },
              { x: "Feb", y: 137 },
              { x: "Mar", y: 61 },
              { x: "Apr", y: 145 },
              { x: "May", y: 26 },
              { x: "Jun", y: 154 },
              { x: "Jul", y: 154 },
              { x: "Aug", y: 154 },
              { x: "Sep", y: 154 },
              { x: "Oct", y: 154 },
              { x: "Nov", y: 154 },
              { x: "Dec", y: 154 },
            ],
          },
        ]}
        margin={{ top: 10, right: 10, bottom: 40, left: 40 }}
        xScale={{
          type: "point",
        }}
        yScale={{
          type: "linear",
        }}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          tickSize: 0,
          tickPadding: 16,
        }}
        axisLeft={{
          tickSize: 0,
          tickValues: 5,
          tickPadding: 16,
        }}
        colors={["#2563eb", "#e11d48"]}
        pointSize={6}
        useMesh={true}
        gridYValues={0}
        theme={{
          tooltip: {
            chip: {
              borderRadius: "9999px",
            },
            container: {
              fontSize: "12px",
              textTransform: "capitalize",
              borderRadius: "6px",
            },
          },
          grid: {
            line: {
              stroke: "#",
            },
          },
        }}
        role="application"
      />
    </div>
  );
}
