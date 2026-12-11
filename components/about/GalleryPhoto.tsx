"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { GalleryPhoto as GalleryPhotoData } from "@/content/about";

type GalleryPhotoProps = {
  photo: GalleryPhotoData;
  /** Crop applied to the thumbnail, e.g. "aspect-square" */
  aspectClassName: string;
};

/** A gallery thumbnail that grows on hover and opens the full photo with its caption in a dialog. */
export default function GalleryPhoto({ photo, aspectClassName }: GalleryPhotoProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  // The full-size photo is lazy until the visitor shows interest, then starts loading before the click
  const [isPrimed, setIsPrimed] = useState(false);
  const prime = () => setIsPrimed(true);

  // Plays the dismiss animation, then closes. Reduced motion skips straight to closing.
  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.classList.contains("is-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.close();
      return;
    }
    dialog.classList.add("is-closing");
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      dialog.classList.remove("is-closing");
      dialog.close();
    };
    dialog.addEventListener("animationend", finish, { once: true });
    // Backup in case the animation never runs, such as in a background tab
    window.setTimeout(finish, 400);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          prime();
          dialogRef.current?.showModal();
        }}
        onPointerEnter={prime}
        onFocus={prime}
        className="group block w-full p-0 text-left outline-none"
        aria-label={`Enlarge photo: ${photo.alt}`}
      >
        <div
          className={`relative overflow-hidden bg-fill transition-transform duration-(--duration-base) ease-out-expo group-hover:scale-[1.02] group-focus-visible:scale-[1.02] group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-accent ${aspectClassName}`}
        >
          <Image
            src={photo.src}
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 640px) 50vw, 13rem"
          />
        </div>
      </button>

      <dialog
        ref={dialogRef}
        className="photo-dialog"
        aria-label={photo.alt}
        // Backdrop clicks land on the dialog element but outside its box; clicks on the card itself stay open
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect();
          const isOutside =
            event.clientX < box.left ||
            event.clientX > box.right ||
            event.clientY < box.top ||
            event.clientY > box.bottom;
          if (event.target === event.currentTarget && isOutside) close();
        }}
        // Escape fires "cancel"; animate out instead of closing immediately
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}
      >
        <figure className="m-0 grid justify-items-center gap-3">
          <Image
            src={photo.src}
            alt={photo.alt}
            className="block h-auto max-h-[76vh] w-auto max-w-full"
            sizes="90vw"
            loading={isPrimed ? "eager" : "lazy"}
            // Shows a blurred preview at full size right away, so the caption never appears alone
            placeholder="blur"
          />
          <figcaption className="max-w-[60ch] text-center text-body text-ink-muted">{photo.caption}</figcaption>
        </figure>
        <button type="button" onClick={close} className="photo-dialog__close" aria-label="Close photo">
          ×
        </button>
      </dialog>
    </>
  );
}
