"use client";
import React from "react";
import {
  Album,
  ArrowDown,
  Bell,
  Circle,
  FireExtinguisher,
  Folder,
  GalleryHorizontal,
  Headphones,
  Home,
  HomeIcon,
  Key,
  Moon,
  Pen,
  Sun,
  Video,
} from "lucide-react";

export function Header({
  lightMode,
  setLightMode,
}: {
  lightMode: boolean;
  setLightMode: (lightMode: boolean) => void;
}) {
  return (
    <div>
      <nav
        className={`px-4 flex items-center justify-between p-4 transition-colors duration-300 ${
          lightMode ? "bg-white text-black" : "bg-black text-white"
        }`}>
        {/* Left section */}
        <div className="flex items-center justify-center">
          <Key className="mx-4" />
          <div
            className={`flex items-center space-x-2 mx-2 p-2 rounded-lg transition-colors duration-300 ${
              lightMode ? "bg-gray-100 text-black" : "bg-gray-800 text-white"
            }`}>
            <Circle />
            bqiewenwewewew
            <ArrowDown />
          </div>
        </div>

        {/* Middle section */}
        <div className="flex items-center justify-between space-x-4">
          <div
            className={`flex items-center space-x-4 p-2 rounded-lg transition-colors duration-300 ${
              lightMode ? "bg-gray-100" : "bg-gray-800"
            }`}>
            <div
              className={`border-none p-2 rounded-lg shadow-lg transition-colors duration-300 ${
                lightMode ? "bg-white text-black" : "bg-gray-700 text-white"
              }`}>
              <Home />
            </div>
            <Album />
            <Video />
            <Pen />
            <FireExtinguisher />
            <Folder />
            <Folder />
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-4">
          <div
            className={`flex items-center gap-1 p-2 rounded-lg transition-colors duration-300 ${
              lightMode ? "bg-gray-100 text-black" : "bg-gray-800 text-white"
            }`}>
            <GalleryHorizontal />
            Gallery
          </div>
          <div
            className={`flex items-center gap-1 p-2 rounded-lg transition-colors duration-300 ${
              lightMode ? "bg-gray-100 text-black" : "bg-gray-800 text-white"
            }`}>
            <Headphones />
            Support
          </div>
          <Bell />
          <div
            className="hover:cursor-pointer"
            onClick={() => setLightMode(!lightMode)}>
            {lightMode ? <Sun /> : <Moon />}
          </div>
          <HomeIcon />
        </div>
      </nav>
    </div>
  );
}
