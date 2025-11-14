"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, MapPin, Clock, Euro } from "lucide-react";
import Link from "next/link";

const mockRecommendations = [
  {
    id: 1,
    steps: [
      { type: "Bus", line: "550", from: "Kamppi", to: "Espoo Center", duration: "25 min" },
      { type: "Walk", from: "Espoo Center", to: "Leppävaara", duration: "10 min" },
      { type: "Train", line: "U", from: "Leppävaara", to: "Helsinki Central", duration: "15 min" }
    ],
    totalDuration: "50 min",
    totalPrice: "3.10",
    departures: ["08:00", "08:30", "09:00"]
  },
  {
    id: 2,
    steps: [
      { type: "Metro", line: "M1", from: "Kamppi", to: "Ruoholahti", duration: "5 min" },
      { type: "Bus", line: "20", from: "Ruoholahti", to: "Espoo Center", duration: "30 min" }
    ],
    totalDuration: "35 min",
    totalPrice: "3.10",
    departures: ["08:15", "08:45", "09:15"]
  }
];

export default function TravelPlanner() {
  const [startLocation, setStartLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (startLocation && destination) {
      setRecommendations(mockRecommendations);
      setSearched(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Travel Planner
          </h1>
          <p className="text-lg text-muted-foreground">
            Plan your journey with real-time route recommendations
          </p>
        </div>

        <Card className="mb-8 max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Plan Your Journey</CardTitle>
            <CardDescription>Enter your starting point and destination</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="start">Starting Location</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="start" 
                    placeholder="e.g., Kamppi, Helsinki" 
                    className="pl-10"
                    value={startLocation}
                    onChange={(e) => setStartLocation(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="destination">Destination</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="destination" 
                    placeholder="e.g., Espoo Center" 
                    className="pl-10"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>
              </div>
              <Button 
                onClick={handleSearch} 
                className="w-full bg-primary hover:bg-primary/90"
                disabled={!startLocation || !destination}
              >
                Find Routes
              </Button>
            </div>
          </CardContent>
        </Card>

        {searched && recommendations.length === 0 && (
          <Card className="max-w-2xl mx-auto">
            <CardContent className="py-8 text-center text-muted-foreground">
              No routes found. Please try different locations.
            </CardContent>
          </Card>
        )}

        <div className="space-y-4 max-w-4xl mx-auto">
          {recommendations.map((route, index) => (
            <Card key={route.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">Route Option {index + 1}</CardTitle>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{route.totalDuration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Euro className="w-4 h-4 text-muted-foreground" />
                      <span className="font-semibold text-primary">{route.totalPrice}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {route.steps.map((step: any, stepIndex: number) => (
                    <div key={stepIndex} className="flex items-start gap-4 pb-4 border-b last:border-b-0 last:pb-0">
                      <div className="bg-primary/10 px-3 py-1 rounded-full text-sm font-medium text-primary min-w-[80px] text-center">
                        {step.type} {step.line || ""}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">{step.from} → {step.to}</div>
                        <div className="text-sm text-muted-foreground">{step.duration}</div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="pt-4">
                    <div className="text-sm text-muted-foreground mb-2">Next departures:</div>
                    <div className="flex gap-2">
                      {route.departures.map((time: string, i: number) => (
                        <Button key={i} variant="outline" size="sm">
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
