import Services from "@/components/services/services";
import { div } from "framer-motion/client";

const ServicesPage = () => {
  return (
    <div className="overflow-hidden">
      <div className="h-screen bg-black">
        <Services />
      </div>
    </div>
  );
};

export default ServicesPage;
