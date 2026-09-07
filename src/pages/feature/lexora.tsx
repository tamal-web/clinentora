import Layout from "@/components/layout";
import FeatureGrid from "@/components/sections/feature/feature-grid";
import Features from "@/components/sections/feature/features";
import ComparisonTable from "@/components/sections/feature/future-ready";
import FeatureGrowth from "@/components/sections/feature/growth";
import FeatureHero from "@/components/sections/feature/hero";
import FeatureIntegration from "@/components/sections/feature/integration";
import { Helmet } from "react-helmet-async";

const LexoraPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Lexora by Clinentora | AI-Powered Legal Management</title>
        <meta
          name="description"
          content="Lexora automates case management, e-discovery, contract lifecycles, and routine tasks — helping legal teams work faster with AI."
        />
      </Helmet>
      <FeatureHero
        productName="Lexora"
        productLogo="/logos/lexora.png"
        productImage="/ss/lexora_ss4.png"
        tagline="Legal work on"
        tagline2="autopilot."
        description="An intelligent docketing platform that automates case management, deadlines, and routine tasks to help legal teams work faster and more efficiently."
      />

      <div className="flex flex-row justify-center mb-[6rem]">
        <img
          src="/lf/c.webp"
          className="max-w-[80rem] w-[90%] px-10 pointer-events-none md:flex hidden"
        />
        <img
          src="/lf/cm.webp"
          className="max-w-[80rem] w-[93%] md:w-[90%] px-2 md:px-10 pointer-events-none md:hidden flex"
        />
      </div>
      <FeatureGrid product="lexora" />
      {/*
         *
      <Features product="lexora" />
         */}
      <FeatureIntegration />
      <ComparisonTable />
      {/*
         *
      <FeatureGrowth />
         */}
    </Layout>
  );
};

export default LexoraPage;
