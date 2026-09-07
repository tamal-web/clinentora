import Layout from "@/components/layout";
import FeatureGrid from "@/components/sections/feature/feature-grid";
import Features from "@/components/sections/feature/features";
import ComparisonTable from "@/components/sections/feature/future-ready";
import FeatureGrowth from "@/components/sections/feature/growth";
import FeatureHero from "@/components/sections/feature/hero";
import FeatureIntegration from "@/components/sections/feature/integration";
import { Helmet } from "react-helmet-async";

const QlerklyPage = () => {
  return (
    <Layout>
      <Helmet>
        <title>Qlerkly by Clinentora | Reliable Legal Case Management</title>
        <meta
          name="description"
          content="Qlerkly helps legal teams organise cases, track important dates, and manage deadlines with ease — no complexity, no steep learning curve."
        />
      </Helmet>
      <FeatureHero
        productName="Qlerkly"
        productLogo="/logos/Qlerkly.png"
        productImage="/ss/qlerkly_ss3.png"
        tagline="Case management made"
        tagline3="simple."
        description="A reliable docketing platform that helps legal teams organise cases, track important dates, and manage deadlines with ease."
      />
      <div className="flex flex-row justify-center mb-[6rem]">
        <img
          src="/qf/q.webp"
          className="max-w-[80rem] w-[90%] px-10 pointer-events-none md:flex hidden"
        />
        <img
          src="/qf/qm.webp"
          className="max-w-[80rem] w-[93%] md:w-[90%] px-2 md:px-10 pointer-events-none md:hidden flex"
        />
      </div>

      <FeatureGrid product="qlerkly" />
      <Features product="qlerkly" />
      <FeatureIntegration />
      <ComparisonTable />
      {/*
         *
      <FeatureGrowth />
         */}
    </Layout>
  );
};

export default QlerklyPage;
