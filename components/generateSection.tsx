import {
  Image,
  Video,
  Edit3,
  Mic,
  Move,
  Train,
  Timer,
  Shuffle,
  LucideAudioWaveform,
  TrainFront,
} from "lucide-react";

const items = [
  {
    icon: Image,
    title: "Image",
    bg: "gray",
    desc: "Create images with styles",
    new: true,
  },
  {
    icon: Video,
    title: "Video",
    bg: "yellow",
    desc: "Generate videos easily",
    new: false,
  },
  {
    icon: Timer,
    bg: "blue",
    title: "Realtime",
    desc: "Realtime AI rendering on a canvas Instant feedback loops",
    new: false,
  },
  {
    icon: Move,
    title: "Enhancer",
    bg: "red",
    desc: "Upscale and enhance images and videos up to 22k",
    new: true,
  },
  {
    icon: Edit3,
    title: "Edit",
    bg: "purple",
    desc: "Add photos, change styles, or expand photos and generations",
    new: true,
  },
  {
    icon: Mic,
    bg: "green",
    title: "Video Lipsync",
    desc: "Lip sync any video to any audio",
    new: true,
  },
  {
    icon: LucideAudioWaveform,
    desc: "Transfer Motion to images and animate characters",
    title: "Motion Transfer",
    bg: "yellow",
    new: true,
  },
  {
    icon: TrainFront,
    title: "Train",
    desc: "Teach Krea to replicate your style, products or characters",
    bg: "gray",
    new: false,
  },
];

export function GenerateSection({ lightMode }: { lightMode: boolean }) {
  return (
    <div className={`${lightMode ? "" : "bg-black"}`}>
      <p
        className={`text-xl font-bold ps-8 pt-10 ${
          lightMode ? "text-black" : "text-white"
        }`}>
        Generate
      </p>
      <div className="grid md:grid-cols-4 gap-6 px-8 mt-4">
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`rounded-xl p-6 flex items-center justify-between hover:shadow-lg transition ${
              lightMode ? "bg-white" : "bg-gray-800"
            }`}>
            <div
              className={`rounded-lg mx-2 p-2 bg-${item.bg}-500 flex items-center justify-center`}>
              <item.icon className="h-8 w-8 text-white" />
            </div>
            <div className="flex-1">
              <h3
                className={`text-lg font-semibold flex items-center gap-1 ${
                  lightMode ? "text-black" : "text-white"
                }`}>
                {item.title}
                {item.new && (
                  <span className="bg-blue-500 px-1 rounded text-white text-xs">
                    New
                  </span>
                )}
              </h3>
              <p
                className={`text-sm mt-2 ${
                  lightMode ? "text-gray-600" : "text-gray-300"
                }`}>
                {item.desc}
              </p>
            </div>
            <button
              className={`px-4 py-2 ms-4 font-semibold rounded-lg hover:bg-gray-200 ${
                lightMode
                  ? "bg-gray-100 text-black"
                  : "bg-gray-700 text-white hover:bg-gray-600"
              }`}>
              Open
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
