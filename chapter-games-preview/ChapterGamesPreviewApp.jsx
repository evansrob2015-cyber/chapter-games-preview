import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ChapterGamesDashboard from "./ChapterGamesDashboard";
import ChapterGamesLeaderboard from "./ChapterGamesLeaderboard";
import { Button } from "@/components/ui/button";

export default function ChapterGamesPreviewApp() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50 p-4">
        <header className="mx-auto mb-6 flex max-w-7xl items-center justify-between">
          <h1 className="text-xl font-bold">Chapter Games Preview</h1>
          <nav className="flex gap-2">
            <Link to="/dashboard">
              <Button variant="secondary">Dashboard</Button>
            </Link>
            <Link to="/leaderboard">
              <Button variant="secondary">Leaderboard</Button>
            </Link>
          </nav>
        </header>

        <main className="mx-auto max-w-7xl">
          <Routes>
            <Route path="/dashboard" element={<ChapterGamesDashboard />} />
            <Route path="/leaderboard" element={<ChapterGamesLeaderboard />} />
            <Route
              path="*"
              element={
                <div className="text-center">
                  <p className="mb-4">Welcome to the Chapter Games preview.</p>
                  <p className="mb-6">Select a view to begin:</p>
                  <div className="flex justify-center gap-4">
                    <Link to="/dashboard">
                      <Button>Go to Dashboard</Button>
                    </Link>
                    <Link to="/leaderboard">
                      <Button>Go to Leaderboard</Button>
                    </Link>
                  </div>
                </div>
              }
            />
          </Routes>
        </main>

        <footer className="mt-10 border-t pt-4 text-center text-xs text-slate-500">
          <p>Feedback? <a href="mailto:feedback@projectuplift.us" className="text-indigo-600">Send us your thoughts</a></p>
        </footer>
      </div>
    </Router>
  );
}
