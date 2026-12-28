"use client";
import dynamic from "next/dynamic";

// Only the guide to makharij shows the finder, so its code is a file of its own: the other articles fetch no more than this line.
const LetterFinder = dynamic(() => import("@/components/site/letter-finder").then((module) => module.LetterFinder));

export function ArticleLetterFinder() {
  return <LetterFinder />;
}
