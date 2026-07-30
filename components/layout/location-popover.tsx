"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function LocationPopover() {
  const [zip, setZip] = useState("");
  const [deliveryZip, setDeliveryZip] = useState("United States");

  function handleUpdate(e: React.FormEvent) {
    e.preventDefault();
    if (!/^\d{5}$/.test(zip)) {
      toast.error("Enter a valid 5-digit ZIP code");
      return;
    }
    setDeliveryZip(zip);
    toast.success(`Delivery location updated to ${zip}`);
  }

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="ghost" size="sm" className="hidden gap-1.5 text-xs lg:inline-flex">
            <MapPin className="size-4 text-primary" />
            <span className="flex flex-col items-start leading-tight">
              <span className="text-muted-foreground">Deliver to</span>
              <span className="font-medium text-foreground">{deliveryZip}</span>
            </span>
          </Button>
        }
      />
      <PopoverContent className="w-72" align="start">
        <form onSubmit={handleUpdate} className="flex flex-col gap-3">
          <div>
            <p className="font-medium text-foreground">Choose your delivery location</p>
            <p className="text-sm text-muted-foreground">Enter a ZIP code to see accurate delivery estimates.</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="zip">ZIP Code</Label>
            <Input id="zip" value={zip} onChange={(e) => setZip(e.target.value)} placeholder="e.g. 10001" maxLength={5} />
          </div>
          <Button type="submit" size="sm">
            Update Location
          </Button>
        </form>
      </PopoverContent>
    </Popover>
  );
}
