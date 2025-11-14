"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const cityData: Record<string, any> = {
  helsinki: {
    name: "Helsinki",
    zones: ["AB", "ABC", "BC", "D"],
    ticketTypes: [
      { id: "single", name: "Single Ticket", price: "3.10" },
      { id: "day", name: "Day Ticket", price: "9.00" },
      { id: "weekly", name: "Weekly Ticket", price: "39.00" },
      { id: "monthly", name: "Monthly Ticket", price: "62.00" }
    ]
  },
  lahti: {
    name: "Lahti",
    zones: ["City", "Regional"],
    ticketTypes: [
      { id: "single", name: "Single Ticket", price: "3.00" },
      { id: "day", name: "Day Ticket", price: "8.00" },
      { id: "weekly", name: "Weekly Ticket", price: "30.00" },
      { id: "monthly", name: "Monthly Ticket", price: "55.00" }
    ]
  },
  turku: {
    name: "Turku",
    zones: ["City"],
    ticketTypes: [
      { id: "single", name: "Single Ticket", price: "3.00" },
      { id: "day", name: "Day Ticket", price: "8.00" },
      { id: "weekly", name: "Weekly Ticket", price: "28.00" },
      { id: "monthly", name: "Monthly Ticket", price: "53.00" }
    ]
  },
  tampere: {
    name: "Tampere",
    zones: ["City", "Regional"],
    ticketTypes: [
      { id: "single", name: "Single Ticket", price: "3.20" },
      { id: "day", name: "Day Ticket", price: "8.50" },
      { id: "weekly", name: "Weekly Ticket", price: "32.00" },
      { id: "monthly", name: "Monthly Ticket", price: "58.00" }
    ]
  },
  oulu: {
    name: "Oulu",
    zones: ["City"],
    ticketTypes: [
      { id: "single", name: "Single Ticket", price: "3.00" },
      { id: "day", name: "Day Ticket", price: "8.00" },
      { id: "weekly", name: "Weekly Ticket", price: "29.00" },
      { id: "monthly", name: "Monthly Ticket", price: "54.00" }
    ]
  }
};

export default function CityTickets() {
  const params = useParams();
  const router = useRouter();
  const citySlug = params.city as string;
  const city = cityData[citySlug];

  const [selectedZone, setSelectedZone] = useState("");
  const [selectedTicket, setSelectedTicket] = useState("");

  if (!city) {
    return <div>City not found</div>;
  }

  const handlePurchase = () => {
    if (selectedZone && selectedTicket) {
      const ticket = city.ticketTypes.find((t: any) => t.id === selectedTicket);
      router.push(`/payment?city=${city.name}&zone=${selectedZone}&ticket=${ticket?.name}&price=${ticket?.price}`);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Navigation />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/regional">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Regional Transport
          </Button>
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            {city.name} Tickets
          </h1>
          <p className="text-lg text-muted-foreground">
            Select your zone and ticket type
          </p>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Purchase Ticket</CardTitle>
            <CardDescription>Choose your travel zone and ticket duration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label htmlFor="zone">Travel Zone</Label>
              <Select value={selectedZone} onValueChange={setSelectedZone}>
                <SelectTrigger id="zone">
                  <SelectValue placeholder="Select a zone" />
                </SelectTrigger>
                <SelectContent>
                  {city.zones.map((zone: string) => (
                    <SelectItem key={zone} value={zone}>
                      Zone {zone}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>Ticket Type</Label>
              <RadioGroup value={selectedTicket} onValueChange={setSelectedTicket}>
                {city.ticketTypes.map((ticket: any) => (
                  <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-primary transition-colors">
                    <div className="flex items-center space-x-3">
                      <RadioGroupItem value={ticket.id} id={ticket.id} />
                      <Label htmlFor={ticket.id} className="cursor-pointer font-normal">
                        {ticket.name}
                      </Label>
                    </div>
                    <span className="font-semibold text-primary">€{ticket.price}</span>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <Button 
              onClick={handlePurchase} 
              className="w-full bg-primary hover:bg-primary/90"
              disabled={!selectedZone || !selectedTicket}
            >
              Continue to Payment
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}