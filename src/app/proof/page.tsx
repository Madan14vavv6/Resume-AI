"use client";

import { NavBar } from "@/components/layout/NavBar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ProofPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F3]">
      <NavBar />

      <main className="flex-1 py-8">
        <div className="max-w-4xl mx-auto px-4 lg:px-6">
          <h1 className="font-serif text-2xl lg:text-3xl font-medium text-[#111111] mb-2">
            Project Proof
          </h1>
          <p className="text-[#6B6B6B] mb-8">
            Artifacts and validation will appear here
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>ATS Score</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#6B6B6B]">
                  ATS scoring analysis will be displayed here
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Keyword Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#6B6B6B]">
                  Keyword matching and suggestions will appear here
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Format Check</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#6B6B6B]">
                  Resume formatting validation will be shown here
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Export Status</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-[#6B6B6B]">
                  PDF export options and status will be available here
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
