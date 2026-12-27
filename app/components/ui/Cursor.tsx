"use client";
import useBlobity from "blobity/lib/react/useBlobity";
import { initialBlobityOptions } from "@/utils/blobity.config";

/** The blob cursor. It turns itself off on touch. */
export default function Cursor() {
  useBlobity(initialBlobityOptions);
  return null;
}
