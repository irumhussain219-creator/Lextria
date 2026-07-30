"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SITE_CONFIG } from "@/constants/site";
import type { Product } from "@/types/product";

export function ProductTabs({ product }: { product: Product }) {
  const tabs = [
    { value: "description", label: "Description" },
    { value: "specifications", label: "Specifications" },
    ...(product.benefits?.length ? [{ value: "benefits", label: "Benefits" }] : []),
    ...(product.ingredients?.length ? [{ value: "ingredients", label: "Ingredients" }] : []),
    ...(product.petInfo ? [{ value: "pet-info", label: "Pet Information" }] : []),
    { value: "shipping", label: "Shipping Info" },
  ];

  return (
    <Tabs defaultValue="description" className="w-full">
      <TabsList className="flex-wrap">
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value}>
            {tab.label}
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="description" className="prose prose-sm max-w-none pt-4 text-muted-foreground">
        <p>{product.description}</p>
      </TabsContent>

      <TabsContent value="specifications" className="pt-4">
        <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
          {product.specifications.map((spec) => (
            <div key={spec.label} className="flex items-center justify-between border-b border-border py-2 text-sm">
              <dt className="text-muted-foreground">{spec.label}</dt>
              <dd className="font-medium text-foreground">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </TabsContent>

      {product.benefits?.length ? (
        <TabsContent value="benefits" className="pt-4">
          <ul className="flex flex-col gap-2">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2 text-sm text-muted-foreground">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                {benefit}
              </li>
            ))}
          </ul>
        </TabsContent>
      ) : null}

      {product.ingredients?.length ? (
        <TabsContent value="ingredients" className="pt-4">
          <p className="text-sm text-muted-foreground">{product.ingredients.join(", ")}.</p>
        </TabsContent>
      ) : null}

      {product.petInfo ? (
        <TabsContent value="pet-info" className="pt-4">
          <dl className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
            <div className="flex items-center justify-between border-b border-border py-2 text-sm">
              <dt className="text-muted-foreground">Suitable For</dt>
              <dd className="font-medium text-foreground">{product.petInfo.species.join(", ")}</dd>
            </div>
            <div className="flex items-center justify-between border-b border-border py-2 text-sm">
              <dt className="text-muted-foreground">Life Stage</dt>
              <dd className="font-medium text-foreground">{product.petInfo.lifeStage}</dd>
            </div>
            {product.petInfo.breedSize && (
              <div className="flex items-center justify-between border-b border-border py-2 text-sm">
                <dt className="text-muted-foreground">Breed Size</dt>
                <dd className="font-medium text-foreground">{product.petInfo.breedSize}</dd>
              </div>
            )}
          </dl>
          {product.petInfo.feedingGuidelines && (
            <p className="mt-4 text-sm text-muted-foreground">{product.petInfo.feedingGuidelines}</p>
          )}
        </TabsContent>
      ) : null}

      <TabsContent value="shipping" className="pt-4 text-sm text-muted-foreground">
        <p>
          Orders ship within 1 business day. Standard shipping is a flat ${SITE_CONFIG.shipping.standardRate} and free
          on orders over ${SITE_CONFIG.shipping.freeShippingThreshold}. Estimated delivery is{" "}
          {SITE_CONFIG.shipping.estimateDaysMin}-{SITE_CONFIG.shipping.estimateDaysMax} business days within the
          contiguous United States.
        </p>
      </TabsContent>
    </Tabs>
  );
}
