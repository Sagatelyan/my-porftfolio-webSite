"use client";

import "react-photo-view/dist/react-photo-view.css";
import { PhotoProvider, PhotoView } from "react-photo-view";

interface Props {
  src: string;
  alt: string;
}

export default function ImageViewer({ src, alt }: Props) {
  return (
    <PhotoProvider>
      <PhotoView src={src}>
        <img src={src} alt={alt} className="border-2 shadow-2xl rounded-2xl" />
      </PhotoView>
    </PhotoProvider>
  );
}
