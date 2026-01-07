import dynamic from "next/dynamic";

const Spline = dynamic(() => import("@splinetool/react-spline"), {
  ssr: false,
});

export const Object = () => (
  <Spline
    className="w-full h-full"
    scene="https://draft.spline.design/ZsnUssjFBC8abbde/scene.splinecode"
  />
);
